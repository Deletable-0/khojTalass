from fastapi import FastAPI
from app.api.routes import found_items, notifications

app = FastAPI()

# Include routers
app.include_router(found_items.router, prefix="/api/v1/found-items")
app.include_router(notifications.router, prefix="/api/v1/notifications")

@app.get("/")
def root():
    return {"message": "Backend is running!"}
