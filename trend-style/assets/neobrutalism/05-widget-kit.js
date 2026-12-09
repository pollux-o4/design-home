/* Widget kit: demo-only actions surface feedback through the shared toast. */
function kitToast(message) {
  showToast(message);
}

function kitSubmit(event) {
  event.preventDefault();
  event.target.reset();
  showToast("Signed in to the demo workspace");
}
