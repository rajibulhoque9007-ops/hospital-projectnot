const appointmentForm = document.getElementById("appointmentForm");

appointmentForm.addEventListener("submit", function(event){

    event.preventDefault();

    const appointment = {

        patientName: document.getElementById("patientName").value,

        patientEmail: document.getElementById("patientEmail").value,

        patientPhone: document.getElementById("patientPhone").value,

        department: document.getElementById("department").value,

        doctor: document.getElementById("doctor").value,

        appointmentDate: document.getElementById("appointmentDate").value,

        appointmentTime: document.getElementById("appointmentTime").value,

        reason: document.getElementById("reason").value

    };

    localStorage.setItem(
        "appointment",
        JSON.stringify(appointment)
    );

    alert("Appointment Booked Successfully!");

    appointmentForm.reset();

    window.location.href = "dashboard.html";

});