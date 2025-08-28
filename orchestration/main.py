from fastapi import FastAPI, Request
from langchain.chat_models import ChatOpenAI
from langchain.agents import initialize_agent, Tool
from langchain_community.tools import DuckDuckGoSearchRun

app = FastAPI()

@app.post("/run-agent")
async def run_agent(request: Request):
    data = await request.json()
    prompt = data.get("prompt")

    llm = ChatOpenAI(model="gpt-4")
    search = DuckDuckGoSearchRun()
    tools = [search]

    agent = initialize_agent(tools, llm, agent_type="zero-shot-react-description")
    response = agent.run(prompt)

    return {"response": response}