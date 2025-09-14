# Fuel Price Tracker

A web application for tracking fuel prices in Israel.  
The system is built with two parts:
- **Frontend (Angular 19):** Allows users to select fuel types, view dynamic charts, and register/login.
- **Backend (.NET Core Web API):** Manages data, fetches from the official API, and stores information in a database.

##  Data Source
Fuel price data is provided by the Israeli government portal (data.gov.il) and is updated **once a month**:  
[Fuel Prices Dataset - data.gov.il](https://data.gov.il/dataset/orl/resource/157689c0-69fb-4923-8b27-c780ed64199d?filters=%D7%9E%D7%95%D7%A6%D7%A8%3A%D7%A7%D7%A8%D7%95%D7%A1%D7%99%D7%A0%2F%D7%93%D7%A1%22%D7%9C%20%D7%91%D7%94%D7%96%D7%A8%D7%9E%D7%94%20(*))

## Features
- Select fuel type (95, diesel, etc.)
- Dynamic fuel price charts by time range (month, 6 months, year)
- Monthly updates from the official government API
- User registration & login (SQL Server + JWT)

## Technologies
- **Frontend:** Angular 19, TypeScript, HTML, CSS
- **Backend:** .NET Core Web API
- **Database:** SQL Server
- **Charts:** Angular Chart.js / ngx-charts
- **Authentication:** JWT (JSON Web Token)



