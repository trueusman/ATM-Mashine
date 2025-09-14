function inserted() {
  document.getElementById("pinContainer").style.display = "inline-block";
  document.getElementById("headingContainer").style.display = "none";
}

var passward = 321;
var userBalance = 50000;

function pinSubmit() {
  var pinElement = document.getElementById("pinCheck");
  var heading = document.getElementById("heading");

  if (pinElement.value == passward) {
    document.getElementById("pinContainer").style.display = "none";
    document.getElementById("mainContainer").style.display = "block";
    heading.style.display = "none";
    document.getElementById("inserted").style.display = "none";
  } else if (pinElement.value === "") {
    alert("⚠ Please Enter Your Pin!");
  } else {
    alert("❌ Invalid Pin! Please Try Again.");
  }
}

function withdrawAmount() {
  document.getElementById("withdrawAmountContainer").style.display = "inline-block";
  document.getElementById("mainContainer").style.display = "none";
}

function withdraw() {
  var withdrawInput = document.getElementById("withdrawInput");
  var total = parseInt(withdrawInput.value);

  if (isNaN(total) || total <= 0) {
    alert("⚠ Please enter a valid amount.");
    return;
  }
  if (total > userBalance) {
    alert("❌ Insufficient Balance!");
    return;
  }

  userBalance -= total;
  alert(`✅ Withdraw Successful!\nRemaining Balance: ${userBalance}`);
  withdrawInput.value = "";
}

function depositAmount() {
  document.getElementById("depositAmountContainer").style.display = "inline-block";
  document.getElementById("mainContainer").style.display = "none";
}

function deposit() {
  var depositInput = document.getElementById("depositInput");
  var total2 = parseInt(depositInput.value);

  if (isNaN(total2) || total2 <= 0) {
    alert("⚠ Please enter a valid amount.");
    return;
  }

  userBalance += total2;
  alert(`✅ Deposit Successful!\nNew Balance: ${userBalance}`);
  depositInput.value = "";
}

function balanceInquery() {
  alert(`💰 Your balance is: ${userBalance}`);
}

function backToMenu() {
  document.getElementById("withdrawAmountContainer").style.display = "none";
  document.getElementById("depositAmountContainer").style.display = "none";
  document.getElementById("mainContainer").style.display = "block";
}

function backToHeadingContainer() {
  document.getElementById("pinCheck").value = "";
  document.getElementById("headingContainer").style.display = "inline-block";
  document.getElementById("pinContainer").style.display = "none";
  document.getElementById("withdrawAmountContainer").style.display = "none";
  document.getElementById("depositAmountContainer").style.display = "none";
  document.getElementById("mainContainer").style.display = "none";
  document.getElementById("heading").style.display = "block";
  document.getElementById("inserted").style.display = "block";
}
