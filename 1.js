const btn = document.createElement("button"); // Жаңа батырма элементін жасаймыз
btn.innerText = "▲"; // Батырмадағы мәтін
btn.id = "topBtn"; // Батырмаға ID тағайындаймыз
document.body.appendChild(btn); // Батырманы құжат денесіне қосамыз

btn.style.position = "fixed"; // Батырманы экранда бекітеміз
btn.style.bottom = "20px"; // Төменгі жиектен 20px қашықтық
btn.style.right = "20px"; // Оң жақ жиектен 20px қашықтық
btn.style.padding = "10px"; // Батырманың ішкі қашықтығы

// Батырманы басқан кезде бетті жоғарыға тегіс жылжыту функциясы
btn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

// Пішінді өңдеу функциясы
function handleForm(event) {
    event.preventDefault(); // Пішіннің стандартты әрекетін (бетті қайта жүктеу) болдырмаймыз
 
    // Пішін деректерін аламыз
    const form = document.getElementById('contactForm');
    const formData = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value
    };
 
    // EmailJS арқылы жіберу
    // 'service_j5lsn2a' - Қызмет ID, 'template_otb99ff' - Шаблон ID
    emailjs.send('service_j5lsn2a', 'template_otb99ff', formData) 
      .then(function(response) {
          alert("Хабарлама сәтті жіберілді!");
          form.reset(); // Пішінді тазалаймыз
      }, function(error) {
          alert("Жіберу кезінде қате шықты: " + JSON.stringify(error));
      });
 
    return false; // Пішіннің басқа әрекеттерін тоқтату үшін
}