<div align="center">

# MalariaDx

### Symptom-Based Malaria Diagnosis and Detection

A machine-learning clinical decision support tool that predicts malaria diagnosis from patient symptoms in real time.

![Python](https://img.shields.io/badge/Python-3.9%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)
![XGBoost](https://img.shields.io/badge/XGBoost-Classifier-EB5E28?style=for-the-badge)
![scikit-learn](https://img.shields.io/badge/scikit--learn-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white)
![Streamlit](https://img.shields.io/badge/Streamlit-FF4B4B?style=for-the-badge&logo=streamlit&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Jupyter](https://img.shields.io/badge/Jupyter-F37626?style=for-the-badge&logo=jupyter&logoColor=white)
![AUC-ROC](https://img.shields.io/badge/AUC--ROC-0.9984-success?style=for-the-badge)
![Hackathon](https://img.shields.io/badge/Hackathon-Entry-blueviolet?style=for-the-badge)

**[Live Demo](https://malaria-diagnosis-detection.vercel.app)**

</div>

---

> **Disclaimer:** This tool supports clinical decision-making only and does not replace professional medical judgement. Always confirm results with laboratory testing.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Model Details](#model-details)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [How to Use](#how-to-use)
- [Notebooks](#notebooks)
- [Key Dependencies](#key-dependencies)
- [Results](#results)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [Authors](#authors)
- [License](#license)

---

## Overview

MalariaDx is an end-to-end malaria diagnosis system. It takes a patient's demographics and presenting symptoms as input and returns a malaria positive or negative prediction together with a confidence score.

For positive cases, the application shows nearby hospitals on an embedded Google Maps view to support immediate referral.

The prediction model is an XGBoost classifier trained on a labelled symptom dataset, and it reaches an **AUC-ROC of 0.9984**. The project was built as a hackathon entry and deployed as a full-stack web application.

---

## Features

| Feature | Description |
|---|---|
| **Instant symptom-based prediction** | Select from 11 common malaria symptoms and receive a diagnosis in real time |
| **Confidence scoring** | Positive and negative probabilities are shown as a visual bar chart |
| **Demographic awareness** | Uses age group, biological sex and derived symptom interaction features |
| **Hospital locator** | Positive cases open an embedded Google Maps view of nearby hospitals, based on the location entered |
| **Clinical interface** | Dark-mode Streamlit interface with a custom design system (Syne and DM Sans fonts, CSS variables) |
| **Full-stack deployment** | Streamlit app and FastAPI backend, with the frontend deployed on Vercel |

---

## Model Details

| Attribute | Value |
|---|---|
| Algorithm | XGBoost Classifier |
| AUC-ROC | 0.9984 |
| Preprocessing | StandardScaler |
| Input features | 17 (demographics, symptoms and engineered features) |

### Input Features

| Group | Features |
|---|---|
| **Demographics** | Age, biological sex (encoded) |
| **Symptoms** (binary flags) | Fever, headache, abdominal pain, general body malaise, dizziness, vomiting, confusion, backache, chest pain, coughing, joint pain |
| **Engineered** | Total symptom count, fever x headache interaction, fever x vomiting interaction, age group (categories 0 to 3) |

---

## Project Structure

```text
Malaria-diagnosis-detection/
├── app.py                            # Streamlit application (main entry point)
├── requirements.txt                  # Python dependencies
├── analysis.ipynb                    # Exploratory data analysis
├── predictive modelling.ipynb        # Initial modelling notebook
├── predictive_modelling_fixed.ipynb  # Corrected and final modelling notebook
├── backend/
│   └── models/
│       ├── model.pkl                 # Trained XGBoost model
│       └── scaler.pkl                # Fitted StandardScaler
├── datasets/                         # Raw and processed data
├── frontend/                         # TypeScript frontend (Vercel deployment)
├── reports and documentations/       # Project reports and write-ups
└── package.json                      # Frontend dependencies
```

---

## Getting Started

### Prerequisites

- Python 3.9 or newer
- Node.js (only needed to run the frontend locally)

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Success007T/Malaria-diagnosis-detection.git
cd Malaria-diagnosis-detection
```

**2. Install the Python dependencies**

```bash
pip install -r requirements.txt
```

**3. Confirm the model files are in place**

The application expects the trained model and scaler at:

```text
backend/models/model.pkl
backend/models/scaler.pkl
```

To retrain the model, run `predictive_modelling_fixed.ipynb` and save the outputs to those paths.

**4. Run the Streamlit app**

```bash
streamlit run app.py
```

The app opens at `http://localhost:8501`.

---

## How to Use

1. **Enter demographics.** Provide the patient's age, biological sex and city or address.
2. **Select symptoms.** Tick every symptom the patient currently has from the grid of 11 options.
3. **Run the diagnosis.** Click the button to generate a prediction.
4. **Review the result.** See the positive or negative outcome, the confidence percentage and the probability chart.
5. **Follow the referral** (positive cases only). An embedded map and a direct link to nearby hospitals appear, based on the location entered.

---

## Notebooks

| Notebook | Purpose |
|---|---|
| `analysis.ipynb` | Exploratory data analysis: distributions, correlations and symptom prevalence |
| `predictive modelling.ipynb` | Initial model training and evaluation |
| `predictive_modelling_fixed.ipynb` | Final corrected pipeline, used to generate the production model files |

---

## Key Dependencies

| Package | Role |
|---|---|
| `xgboost` | Classification model |
| `scikit-learn` | Preprocessing and evaluation |
| `streamlit` | Web application interface |
| `fastapi` | Backend API |
| `pandas`, `numpy` | Data manipulation |
| `joblib` | Model serialisation |
| `folium`, `streamlit-folium` | Map rendering |
| `geopy` | Geocoding support |

See `requirements.txt` for the full pinned list.

---

## Results

The XGBoost model shows strong diagnostic performance on the test set:

- **AUC-ROC of 0.9984**, indicating near-perfect class separation
- Confidence scores shown in the interface alongside each prediction
- A probability chart for both positive and negative outcomes

---

## Deployment

| Component | Where it runs |
|---|---|
| **Frontend** | [Vercel](https://vercel.com): [malaria-diagnosis-detection.vercel.app](https://malaria-diagnosis-detection.vercel.app) |
| **Backend** | FastAPI server in `backend/` |
| **Streamlit app** | Run locally, or deploy to Streamlit Community Cloud |

---

## Contributing

Pull requests are welcome. For significant changes, please open an issue first to discuss what you would like to change.

---

## Authors

| Name | Links |
|---|---|
| **Success Umazayi** | [GitHub](https://github.com/Success007T) / [Portfolio](https://successumazayi.netlify.app) |
| **Emmanuel Nneji** | [GitHub](https://github.com/nuelrl) |

---

## License

This project is open source. See the repository for licence details.