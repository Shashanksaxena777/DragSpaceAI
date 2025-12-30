from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
from collections import defaultdict, deque

app = FastAPI()

# -----------------------------
# CORS (REQUIRED)
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# MODELS
# -----------------------------
class Node(BaseModel):
    id: str
    type: str
    data: Dict[str, Any] | None = None

    class Config:
        extra = "allow"

class Edge(BaseModel):
    source: str
    target: str

    class Config:
        extra = "allow"

class PipelineRequest(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

# -----------------------------
# DAG CHECK
# -----------------------------
def is_dag(nodes: List[Node], edges: List[Edge]) -> bool:
    graph = defaultdict(list)
    indegree = {node.id: 0 for node in nodes}

    for edge in edges:
        graph[edge.source].append(edge.target)
        indegree[edge.target] += 1

    queue = deque([n for n in indegree if indegree[n] == 0])
    visited = 0

    while queue:
        node = queue.popleft()
        visited += 1
        for neighbor in graph[node]:
            indegree[neighbor] -= 1
            if indegree[neighbor] == 0:
                queue.append(neighbor)

    return visited == len(nodes)
    
@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

# -----------------------------
# API
# -----------------------------
@app.post("/pipelines/parse")
def parse_pipeline(payload: PipelineRequest):
    return {
        "status": 'parsed',
        "num_nodes": len(payload.nodes),
        "num_edges": len(payload.edges),
        "is_dag": is_dag(payload.nodes, payload.edges),
    }
