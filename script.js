// Function to handle sending the form payload directly to WhatsApp
function sendWhatsApp() {
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value.trim();

    if (!name || !phone) {
        alert("Please fill in your Name and Phone Number before sending.");
        return;
    }

    // Replace with the client's actual WhatsApp phone number (with country code, no + or spaces, e.g., 233XXXXXXXXX)
    const clientWhatsAppNumber = "[Insert Phone Number]"; 

    const text = `Hello, I would like to book a cleaning service.%0A%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Service:* ${service}%0A*Details:* ${message}`;
    
    const whatsappURL = `https://wa.me/$+233249453510?text=${text}`;
    window.open(whatsappURL, '_blank');
}

// Function to handle sending the form payload via SMS link scheme
function sendSMS() {
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value.trim();

    if (!name || !phone) {
        alert("Please fill in your Name and Phone Number before sending.");
        return;
    }

    // Replace with the client's actual phone number for receiving SMS
    const clientSMSNumber = "[Insert Phone Number]";

    const text = `New Cleaning Inquiry:%0AName: ${name}%0APhone: ${phone}%0AService: ${service}%0ADetails: ${message}`;
    
    const smsURL = `sms:${clientSMSNumber}?body=${encodeURIComponent(text)}`;
    window.location.href = smsURL;
}