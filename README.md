WattWise. Home Electricity Bill Estimator
1. Project Description
WattWise is a web app (browser-based app). It is built on HTML5, CSS3 & pure JavaScript (without the usage of any extra libraries & servers).
WattWise is a utility web app to estimate home electricity usage in Nepal. It measures day-to-day & month-to-month usage of electricity (kWh or units) and calculate the monthly cost. It does it using information of appliances, their power, quantity, daily hours of operation, unit price etc.
It is simple in look and feel and works for any device. It has a single page with Home / Calculator / About sections. Also, it has a button to switch between English & Nepali languages.

2. Key Features
a. Bilangual Toggle (EN /४० / नेपाली)

- It is a toggle to switch all the headings, menus, labels, presets, errors, unit (kWh / युनिट), currency (Rs. / रु.) from English to Nepali and vice versa. Saves your appliances & results
b. Nebali Household Appliances (Presets + User Custom Entry)

- 12 appliances (Ceiling Fan / LED Light Bulb / Television / Refrigerator / Rice Cooker / Induction Stove / Water Pump / Electric Geyser / Air Conditioner / Laptop / Washing Machine / Wi-Fi Router) Presets for average power & daily hour inputs.
- Any of your own appliance for the input
- Dynamic Appliance Management (Add, Edit, Remove)
	You can add more than one appliance.  You can edit by clicking Edit and then Save or Cancel.  Also you can remove any time the appliance.

- Custom electricity rate
	The default is Rs. 10 Per unit (kWh).  You can set to your rate.

- Consumption & Cost break down using formulas
	Daily Energy consumption (KWH) = (Power (Watts) * Quantity * Daily usage hour)/1000
	Monthly Energy consumption (KWH) = Daily Energy Consumption * 30
	Estimated Monthly Bill = Monthly Energy Consumption * Electricity rate (per KWH)
	Displays
	- Daily usage
	- 30 days (Monthly) Units
	- Estimated monthly bill
	- Break down table of each appliance
	Wattwise

- Input validation & One click reset
	Validate input for
		- Name of appliances
		- Wattage (must be a +ve)
		- Quantity - (number >= 1)
		- Daily hours (range 0.1 - 24)
		- Rate (must be +ve)
	Show error messages with fields
	Reset Calculator button for fresh start

- Neat and Responsive design (color used Gray, white, dark blue, green)
	Looks good on Desktop, tablet, phone

## 3. Project File Structure
All file to be saved inside root folder
wattwise/
├── index.html | Page structure, navigation bar, appliance form, result section, about section 
├── style.css | Responsive grid layout, dark blue & green theme, tables, mobile breakpoints
├── script.js | translations(EN/NE), appliance presets, CRUD actions, validation & calculation
└── README.md | Project documentation
```

