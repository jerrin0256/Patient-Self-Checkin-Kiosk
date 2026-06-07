
from fastapi import FastAPI
from database import engine,Base,SessionLocal
import models
from schemas import PatientCreate
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
Base.metadata.create_all(bind=engine)

@app.get("/")
def home():
    return{"message": "Hospital API Running"}

@app.post("/patients")
def create_patient(patient: PatientCreate):

    db = SessionLocal()


    last_patient = db.query(models.Patient).order_by(
        models.Patient.id.desc()
    ).first()

    if last_patient:
        token_number = f"T{last_patient.id + 1:03d}"
    else:
        token_number = "T001"

    new_patient = models.Patient(
        name=patient.name,
        age=patient.age,
        gender=patient.gender,
        mobile=patient.mobile,
        address=patient.address,
        department=patient.department,
        token=token_number
    )

    db.add(new_patient)
    db.commit()
    db.refresh(new_patient)

    return {
        "message": "Patient Registered Successfully",
        "token": token_number
    }

@app.get("/patients")   
def get_patients(): 
    db = SessionLocal()
    patients = db.query(models.Patient).all()
    return patients