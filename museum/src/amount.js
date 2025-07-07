// document.addEventListener('DOMContentLoaded', () => {
//   const stepDownButtons = document.querySelectorAll('.step-down');

//   stepDownButtons.forEach(button => {
//     button.addEventListener('click', () => {
//       const input = button.nextElementSibling;
//       if (input && input.stepDown) {
//         input.stepDown();
//       }
//     });
//   });
// });
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.step-down').forEach(button => {
    button.addEventListener('click', () => {
      const input = button.nextElementSibling;
      if (input && input.stepDown) {
        input.stepDown();
      }
    });
  });

  document.querySelectorAll('.step-up').forEach(button => {
    button.addEventListener('click', () => {
      const input = button.previousElementSibling;
      if (input && input.stepUp) {
        input.stepUp();
      }
    });
  });
});