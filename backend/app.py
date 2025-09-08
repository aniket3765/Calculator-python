from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from calculate import Calculator
import config


class CalculationRequest(BaseModel):
    lflt_num1: float
    lflt_num2: float
    lstr_operator: str


app = FastAPI(title=config.APP_NAME)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/calculate")
def calculate_route(body: CalculationRequest):
    lcalc_instance = Calculator(body.lflt_num1, body.lflt_num2)

    try:
        lflt_result = lcalc_instance.calculate(body.lstr_operator)
    except ValueError as lerr:
        raise HTTPException(status_code=400, detail=str(lerr))

    return {
        "num1": body.lflt_num1,
        "num2": body.lflt_num2,
        "operator": body.lstr_operator,
        "result": lflt_result
    }
