# Agentic Travel Co-Pilot V1  
**One-Form → Best/Cheapest Travel Plan Generator**  
(India-focused domestic trips – e.g. Bengaluru → Manali Oct 22–24)

Last updated: March 2026  
Current status: V1 design finalized – implementation ready

## 1. Product Overview

**Goal**  
Allow users to input travel details via a clean form (no long prompt) and receive a comprehensive report in <60–90 seconds containing:

- Best & Cheapest **flights** (Amadeus)
- Best & Cheapest **accommodations** (Airbnb via MCP)
- Best & Cheapest **ground transport** (bus / cab / train via research)
- Day-by-day **itinerary** with estimated costs, timings, weather notes, and practical tips

**Value Proposition**  
Saves 4–8 hours of manual comparison across MakeMyTrip, Booking.com, redBus, Airbnb, Google, etc.

**V1 Constraints / Decisions**

- No user login / persistent memory
- No booking automation (only deep links)
- No Reddit MCP (due to reliability issues)
- Only Tavily MCP for web research (no Brave)
- Accommodations via Airbnb MCP (not hotels via Amadeus)
- LLM provider: OpenRouter
- Amadeus Self-Service APIs used (aware of July 2026 EOL)

## 2. User Experience (UX)

**Input Form** (single page – Next.js recommended)

Fields:
- From city           (autocomplete, default: Bengaluru)
- To destination      (autocomplete)
- Departure date      (calendar picker)
- Return date         (calendar picker)
- Adults / Children   (counters)
- Budget range        (slider – e.g. ₹20k–₹1.5L per person)
- Trip style          (multi-select chips: Adventure / Relaxed / Foodie / Family / Budget / Cultural)
- Optional notes      (single line text: "window seats, vegetarian food only, avoid early flights")

Button: **Plan My Trip**

**Output**  
Streaming report (cards appear progressively):

1. Flight section (Best / Cheapest cards + price + airline + duration + link)
2. Accommodation section (Airbnb listings – Best / Cheapest + photos + price + link)
3. Transport section (Best / Cheapest ground options + price + operator + link)
4. Itinerary (day-by-day Markdown with timings, costs, notes)
5. Total estimated cost range
6. Sources / Citations section (numbered list with URLs)

## 3. Architecture (LangGraph multi-agent)
User Form → structured JSON
↓
Orchestrator (Supervisor Agent – OpenRouter LLM)
↓ parallel fan-out
├── Researcher          ← Tavily MCP (multi-query)
├── Flight Specialist   ← LangChain AmadeusToolkit
├── Accommodation       ← @openbnb/mcp-server-airbnb
├── Transport           ← Tavily MCP (multi-query)
└── Itinerary Planner   ← aggregates previous results
→ Final Report Node → Markdown + sources list

**State**  
- LangGraph messages
- In-memory dict containing:
  - form_data (dict)
  - researcher_results
  - flight_results
  - accommodation_results
  - transport_results
  - sources: List[Dict[title, url, snippet]]

## 4. Agents & Tools Matrix

| Agent                  | Primary Tool / MCP                              | LLM Tasks / Responsibility                                      | Output Shape                     |
|------------------------|--------------------------------------------------|------------------------------------------------------------------|----------------------------------|
| Researcher            | Tavily MCP (remote)                             | Generate 5–8 targeted queries → parallel calls → summarize      | dict(weather, events, permits, tips, sources) |
| Flight Specialist     | langchain_community.agent_toolkits.amadeus      | Use toolkit tools (airport lookup + flight search)             | dict(best, cheapest, sources: ["Amadeus API"]) |
| Accommodation Specialist | @openbnb/mcp-server-airbnb                   | Search listings by location/dates/guests → rank best/cheapest   | dict(best_listing, cheapest_listing, sources) |
| Transport Specialist  | Tavily MCP (remote)                             | Generate 4–7 queries (redBus, HRTC, Ola, inDrive, etc.)         | dict(best_option, cheapest_option, sources) |
| Itinerary Planner     | No new tools – reads state                      | Combine all data → create 3-day structured plan                 | Markdown day-by-day + total cost estimate |

## 5. Tech Stack – Final

| Layer                  | Technology                                      | Notes / Rationale / Setup Command                              |
|------------------------|--------------------------------------------------|----------------------------------------------------------------|
| Orchestration         | LangGraph                                       | Stateful multi-agent graph                                     |
| LLM Provider          | OpenRouter                                      | `https://openrouter.ai/api/v1` – OpenAI-compatible             |
| Web Research          | Tavily MCP (remote)                             | `https://mcp.tavily.com/mcp/?tavilyApiKey=xxx`                 |
| Flights               | langchain-community AmadeusToolkit              | Official toolkit – `pip install langchain-community`           |
| Accommodations        | @openbnb/mcp-server-airbnb                      | `npx -y @openbnb/mcp-server-airbnb` or Docker                  |
| Structured Output     | Pydantic v2                                     | Everywhere for tool & agent responses                          |
| Frontend              | Next.js App Router (recommended) / Streamlit    | Streaming UI with cards                                        |
| Backend               | FastAPI + LangGraph                             | `/plan` endpoint                                               |
| Deployment            | Docker Compose + Render / Fly.io / Railway      | ~₹1500–3000 / month for MVP                                    |

## 10. Project Folder Structure Skeleton
agentic-travel-copilot/
├── backend/
│   ├── app/
│   │   ├── init.py
│   │   ├── main.py                 # FastAPI entry point
│   │   ├── graph.py                # Full LangGraph definition
│   │   ├── nodes.py                # All agent nodes
│   │   ├── tools.py                # MCP + Amadeus tool bindings
│   │   ├── schemas.py              # Pydantic models
│   │   └── report_generator.py     # Final Markdown report builder
│   ├── .env
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/                       # Next.js or Streamlit
│   └── (your choice)
├── docker-compose.yml
├── README.md
└── Agentic-Travel-Co-Pilot-V1.md   # ← this file


## 11. Detailed Code Snippets & LangGraph Examples

### 11.1 requirements.txt (backend)
```txt
fastapi
uvicorn
langgraph
langchain-community
langchain-openai
pydantic
httpx
python-dotenv
mcp

11.2 .env.example
OPENROUTER_API_KEY=sk-or-...
TAVILY_API_KEY=tvly-...
AMADEUS_CLIENT_ID=...
AMADEUS_CLIENT_SECRET=...

11.3 tools.py – All MCP + Amadeus Bindings

from langchain_community.agent_toolkits.amadeus.toolkit import AmadeusToolkit
from langgraph.tools import MCPTool
from langchain_openai import ChatOpenAI
import os

# OpenRouter LLM (used by all agents)
llm = ChatOpenAI(
    model="anthropic/claude-3.5-sonnet",   # or meta-llama/llama-3.1-70b
    base_url="https://openrouter.ai/api/v1",
    api_key=os.getenv("OPENROUTER_API_KEY"),
)

# 1. Tavily MCP (remote - primary research)
tavily_mcp = MCPTool.from_server(
    name="tavily",
    url=f"https://mcp.tavily.com/mcp/?tavilyApiKey={os.getenv('TAVILY_API_KEY')}"
)

# 2. Airbnb MCP
airbnb_mcp = MCPTool.from_server(
    name="airbnb",
    command="npx",
    args=["-y", "@openbnb/mcp-server-airbnb"]
)

# 3. Amadeus Toolkit (flights only)
amadeus_toolkit = AmadeusToolkit()
amadeus_tools = amadeus_toolkit.get_tools()   # single_flight_search + airport_lookup

tools = [tavily_mcp, airbnb_mcp] + amadeus_tools

11.4 nodes.py – LangGraph Node Examples
Researcher Node (Multi-Query + Tavily)

from langgraph.types import Command
from langchain_core.messages import HumanMessage
from pydantic import BaseModel
from typing import List, Dict

class ResearchOutput(BaseModel):
    summary: str
    sources: List[Dict[str, str]]

async def researcher_node(state):
    # LLM generates targeted queries
    query_prompt = f"""Generate 6-8 precise search queries for this trip:
    {state['form_data']}
    Focus on weather, road conditions, permits, events, local tips."""
    
    queries = await llm.with_structured_output(list[str]).ainvoke(query_prompt)
    
    # Parallel Tavily calls
    results = await tavily_mcp.batch([
        {"name": "search", "arguments": {"query": q, "search_depth": "advanced"}} 
        for q in queries
    ])
    
    # Collect sources for citations
    sources = []
    for r in results:
        if hasattr(r, "content"):
            sources.extend(r.content[0].model_dump().get("sources", []))
    
    return Command(
        update={
            "messages": [HumanMessage(content=f"Research complete: {len(results)} results")],
            "research_data": results,
            "sources": state.get("sources", []) + sources
        }
    )

Accommodation Specialist Node (Airbnb MCP)

async def accommodation_node(state):
    form = state["form_data"]
    result = await airbnb_mcp.ainvoke({
        "name": "search_listings",
        "arguments": {
            "location": form["destination"],
            "check_in": form["departure_date"],
            "check_out": form["return_date"],
            "guests": form["adults"] + form["children"],
            "max_price": form.get("budget", 15000)
        }
    })
    
    return Command(
        update={
            "accommodation_data": result,
            "sources": state.get("sources", []) + result.get("sources", [])
        }
    )

Flight Specialist Node (Amadeus)

async def flight_node(state):
    # Amadeus toolkit tools are already bound
    # LangGraph agent can call them directly
    return Command(update={"flight_data": "result_from_amadeus_tools"})

Itinerary Planner Node (Aggregation)

async def itinerary_node(state):
    prompt = f"""Create a 3-day itinerary using:
    Research: {state.get('research_data')}
    Flights: {state.get('flight_data')}
    Accommodation: {state.get('accommodation_data')}
    Transport: {state.get('transport_data')}
    User style: {state['form_data']['trip_style']}
    """
    
    itinerary = await llm.ainvoke(prompt)
    
    return Command(
        update={
            "messages": [HumanMessage(content=str(itinerary))],
            "final_itinerary": itinerary.content,
            "sources": state.get("sources", [])
        }
    )

11.5 graph.py – Full LangGraph Skeleton

from langgraph.graph import StateGraph, START, END
from langgraph.prebuilt import create_react_agent
from typing import TypedDict, Annotated
from operator import add

class AgentState(TypedDict):
    messages: Annotated[list, add]
    form_data: dict
    research_data: dict
    flight_data: dict
    accommodation_data: dict
    transport_data: dict
    final_itinerary: str
    sources: list

graph = StateGraph(AgentState)

# Add nodes
graph.add_node("researcher", researcher_node)
graph.add_node("flights", flight_node)
graph.add_node("accommodation", accommodation_node)
graph.add_node("transport", transport_node)   # similar to researcher
graph.add_node("itinerary", itinerary_node)
graph.add_node("report", report_node)         # final Markdown builder

# Parallel execution
graph.add_edge(START, "researcher")
graph.add_edge(START, "flights")
graph.add_edge(START, "accommodation")
graph.add_edge(START, "transport")

# Wait for all then go to itinerary
graph.add_edge(["researcher", "flights", "accommodation", "transport"], "itinerary")
graph.add_edge("itinerary", "report")
graph.add_edge("report", END)

app = graph.compile()

11.6 main.py – FastAPI Endpoint (streaming ready)

from fastapi import FastAPI
from fastapi.responses import StreamingResponse

app = FastAPI()

@app.post("/plan")
async def plan_trip(form_data: dict):
    initial_state = {"form_data": form_data, "messages": [], "sources": []}
    
    async def stream():
        async for chunk in app.astream_events(initial_state, version="v2"):
            if chunk["event"] == "on_chain_end":
                yield f"data: {chunk['data']}\n\n"
    
    return StreamingResponse(stream(), media_type="text/event-stream")