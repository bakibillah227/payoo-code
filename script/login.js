document.getElementById("login-btn").addEventListener("click", function () {
  // 1---Get the mobile number input
  const numberInput = document.getElementById("input-number");
  const contractNumber = numberInput.value;
  console.log(contractNumber);

  // 2---get the pin
  const inputPin = document.getElementById("input-pin");
  const pin = inputPin.value;
  console.log(pin);

  // 3---match the pin and mobile number
  if (contractNumber == "01306935509" && pin == "1234") {
      // 3/1---true::>>alert >> homepage
      
      alert("login success");
      
      window.location.assign("./home.html");
  } else {
    // 3/2---false::>>alert >> return

    alert("login failed");
    return;
  }
});
