document.addEventListener('DOMContentLoaded', () => {

    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.page-section');
    const welcomeNameElement = document.getElementById('welcome-name');
    const contactForm = document.getElementById('contact-form');
    
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('nav ul');


    function navigateTo(targetId) {
        sections.forEach(section => {
            section.classList.add('hidden');
        });

        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.classList.remove('hidden');
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === targetId) {
                link.classList.add('active');
            }
        });


        if (mainNav.classList.contains('active')) {
            mainNav.classList.remove('active');
            navToggle.classList.remove('active');
        }
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const targetId = link.getAttribute('href');
            navigateTo(targetId);
        });
    });


    navToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        navToggle.classList.toggle('active');
    });


    function setWelcomeName() {
        let userName = localStorage.getItem('companyWelcomeName');
        if (!userName) {

            userName = "Altene Company"; 
        }

        welcomeNameElement.textContent = userName; 
    }


    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();


            const name = document.getElementById('c-name').value;
            const email = document.getElementById('c-email').value;
            const phone = document.getElementById('c-phone').value; 
            const birthdate = document.getElementById('c-birthdate').value;
            const message = document.getElementById('c-message').value; 
            const genderRadio = document.querySelector('#contact-form input[name="gender"]:checked');
            const gender = genderRadio ? genderRadio.value : "Tidak Disebutkan";


            if (name.trim() === "" || email.trim() === "" || phone.trim() === "" || message.trim() === "") {

                const outputArea = document.getElementById('output-area');
                outputArea.innerHTML = `
                    <h3>ERROR: Submission Failed</h3>
                    <p style="color: #c0392b; font-weight: 600;">⚠️ Mohon lengkapi field Nama Stakeholder/Perusahaan, Email, Nomor Telepon, dan Rincian Inquiry.</p>
                `;
                outputArea.style.border = '1px solid #c0392b';
                outputArea.style.backgroundColor = '#fdeaea';
                return;
            }


            const now = new Date();
            document.getElementById('output-time').textContent = now.toLocaleString('id-ID');


            document.getElementById('output-c-name').textContent = name;
            document.getElementById('output-c-email').textContent = email;
            document.getElementById('output-c-phone').textContent = phone;
            document.getElementById('output-c-birthdate').textContent = birthdate || "-";
            document.getElementById('output-c-gender').textContent = gender;
            document.getElementById('output-c-message').textContent = message;


            const outputArea = document.getElementById('output-area');
            outputArea.innerHTML = `<h3>Message Submission Summary</h3><p style="color: #27ae60; font-weight: 600;">✅ Inquiry telah berhasil disubmit. Detail ditampilkan di bawah.</p>` + outputArea.innerHTML;
            outputArea.style.border = '1px solid #f7a04950';
            outputArea.style.backgroundColor = '#fcf7e0';


            contactForm.reset();
        });
    }

    setWelcomeName();

    const initialHash = window.location.hash || '#home';
    navigateTo(initialHash); 
});