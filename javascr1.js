function convertTemp() {
	const input = document.getElementById("temperatureInput").value;
	const fromUnit = document.getElementById("fromUnit").value;
	const toUnit = document.getElementById("toUnit").value;
	const resultDiv = document.getElementById("result");

	if (input === "" || isNaN(input)) {
	    resultDiv.textContent = " ! Please enter a valid number.";
	    return;
	}

	let temp = parseFloat(input);
	let result;

	// Convert input to Celsius
	switch (fromUnit) {
	    case "F":
	        temp = (temp - 32) * 5 /9;
	        break;
	    case "K":
	    	
	         temp = temp - 273.15;
	         break;
	}

	//Convert Celsius to target unit
	switch (toUnit) {
	     case "F":
	          result = (temp * 9 / 5) + 32;
	          break;
	     case "K":
	           result = temp + 273.15;
	           break;
	     default:
	          result = temp;
	}

    resultDiv.textContent = `Converted Temperature: ${result.toFixed(2)} ${toUnit}`;
}