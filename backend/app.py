from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd


app = FastAPI(
    title="PerkPilot AI",
    description="Benefit Underutilization Analytics & Realization Engine",
    version="1.0.0"
)


# --------------------------------------------------
# CORS
# --------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --------------------------------------------------
# HOME
# --------------------------------------------------

@app.get("/")
def home():
    return {
        "message": "PerkPilot AI Backend is running"
    }


# --------------------------------------------------
# DASHBOARD
# --------------------------------------------------

@app.get("/api/dashboard")
def dashboard():

    df = pd.read_csv(
        "data/processed/customer_intelligence.csv"
    )

    total_customers = int(
        df["cc_num"].nunique()
    )

    total_eligible = float(
        df["total_eligible_benefit"].sum()
    )

    total_used = float(
        df["total_benefit_used"].sum()
    )

    total_unclaimed = float(
        df["total_unclaimed_benefit"].sum()
    )

    utilization_rate = (
        (total_used / total_eligible) * 100
        if total_eligible > 0
        else 0
    )

    high_priority = int(
        (df["priority"] == "HIGH").sum()
    )

    return {
        "total_customers": total_customers,
        "total_eligible_benefit": round(
            total_eligible, 2
        ),
        "total_benefit_used": round(
            total_used, 2
        ),
        "total_unclaimed_benefit": round(
            total_unclaimed, 2
        ),
        "utilization_rate": round(
            utilization_rate, 2
        ),
        "high_priority_customers": high_priority
    }


# --------------------------------------------------
# TOP 10 CUSTOMERS
# --------------------------------------------------

@app.get("/api/top-customers")
def top_customers():

    df = pd.read_csv(
        "data/processed/customer_intelligence.csv"
    )

    top = df.sort_values(
        "opportunity_score",
        ascending=False
    ).head(10)

    return top[
        [
            "cc_num",
            "first",
            "last",
            "total_unclaimed_benefit",
            "opportunity_score",
            "priority",
            "recommendation"
        ]
    ].to_dict(
        orient="records"
    )


# --------------------------------------------------
# ALL CUSTOMERS
# --------------------------------------------------

@app.get("/api/customers")
def all_customers():

    df = pd.read_csv(
        "data/processed/customer_intelligence.csv"
    )

    df = df.sort_values(
        "opportunity_score",
        ascending=False
    )

    return df[
        [
            "cc_num",
            "first",
            "last",
            "total_unclaimed_benefit",
            "opportunity_score",
            "priority",
            "recommendation"
        ]
    ].to_dict(
        orient="records"
    )


# --------------------------------------------------
# CATEGORY ANALYSIS
# --------------------------------------------------

@app.get("/api/categories")
def categories():

    df = pd.read_csv(
        "data/processed/category_summary.csv"
    )

    df = df.sort_values(
        "unclaimed_benefit",
        ascending=False
    )

    return df[
        [
            "category",
            "benefit_name",
            "eligible_benefit",
            "benefit_used",
            "unclaimed_benefit",
            "utilization_rate",
            "underutilization_rate",
            "transaction_count"
        ]
    ].to_dict(
        orient="records"
    )