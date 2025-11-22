from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from .database import SessionLocal, engine

from . import models
models.Base.metadata.create_all(bind=engine)
app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
    

	


@app.get("/ping")
def ping():
    # Return a JSON object with a 'message' key so frontend can read data.message
    return {"message": "hey hi whatsapp.........."}

@app.post("/items")
def create_item(title :str,db :Session = Depends(get_db)):
    item = models.Item(title=title)
    db.add(item)
    db.commit()
    db.refresh(item)
    return item

@app.get("/items")
def list_items(db :Session =  Depends(get_db)):
    items = db.query(models.Item).all()
    return [{"id": it.id, "title": it.title} for it in items]