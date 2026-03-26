function printSummary() {
  // Get inputs
  let name = document.getElementById("name").value;
  let id = document.getElementById("idnum").value;
  let service = document.getElementById("service").value;
  let sessions = parseInt(document.getElementById("sessions").value);
  let custType = document.getElementById("custType").value;

  // Calculate subtotal
  let subtotal = calculateSubtotal(service, sessions);

  // Calculate discount
  let discount = calculateDiscount(subtotal, custType);

  // Final total
  let total = subtotal - discount;

  // Display output
  document.getElementById("output").innerHTML =
    "Name: " + name + "<br>" +
    "ID Number: " + id + "<br>" +
    "Service: " + service + "<br>" +
    "Sessions: " + sessions + "<br>" +
    "Customer Type: " + custType + "<br>" +
    "Subtotal: PHP " + subtotal + "<br>" +
    "Discount: PHP " + discount + "<br>" +
    "Total: PHP " + total;

  return false; // prevent page reload
}

// Function for pricing
function calculateSubtotal(service, sessions) {
  let price;

  switch (service) {
    case "Dental Check-up":
      price = 850;
      break;
    case "Eye Check-up":
      price = 900;
      break;
    case "Physical Exam":
      price = 800;
      break;
    default:
      return "Service not found";
  }

  return price * sessions;
}

// Function for discount
function calculateDiscount(total, custType) {
  if (custType === "PWD/Senior") {
    return total * 0.15;
  } else {
    return 0;
  }
}