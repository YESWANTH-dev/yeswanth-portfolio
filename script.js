document.getElementById("name").innerText = CONFIG.name;
document.getElementById("role").innerText = CONFIG.role;
document.getElementById("profile-img").src = CONFIG.profileImage;
document.getElementById("footer-name").innerText = CONFIG.name;
document.getElementById("year").innerText = new Date().getFullYear();


document.getElementById("resume").href = CONFIG.resumeLink;
document.getElementById("github").href = CONFIG.github;
document.getElementById("linkedin").href = CONFIG.linkedin;


const container = document.querySelector(".project-container");

CONFIG.projects.forEach(project => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <h3>${project.name}</h3>
    <p>${project.desc}</p>
    <div class="card-links">
      <a href="${project.github}" class="btn secondary-btn" target="_blank">
        <i class="fab fa-github"></i> Source Code
      </a>
    </div>
  `;

  container.appendChild(card);
});


const skillsContainer = document.getElementById("skills-container");

CONFIG.skills.forEach(skill => {
  const span = document.createElement("span");
  span.classList.add("skill");
  span.innerText = skill;
  skillsContainer.appendChild(span);
});


const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); 
    }
  });
}, observerOptions);

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async function(e) {
  e.preventDefault();

  const btn = form.querySelector("button");
  const originalText = btn.innerHTML;

  btn.innerHTML = "Sending...";
  btn.disabled = true;

  const data = new FormData(form);

  try {
    const response = await fetch("https://formspree.io/f/mjgjgqpp", {
      method: "POST",
      body: data,
      headers: {
        'Accept': 'application/json'
      }
    });

    if (response.ok) {
      status.innerText = "🚀 Message sent successfully!";
      form.reset();

      btn.innerHTML = "Message Sent!";
      btn.style.background = "#10b981";

    } else {
      status.innerText = "❌ Something went wrong!";
      btn.innerHTML = originalText;
    }

  } catch (error) {
    status.innerText = "❌ Network error!";
    btn.innerHTML = originalText;
  }

  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.disabled = false;
    btn.style.background = "";
  }, 3000);
});

document.querySelectorAll('.fade-in').forEach(element => {
  observer.observe(element);
});


document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const btn = this.querySelector('button');
  const originalText = btn.innerHTML;
  
  btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
  btn.style.background = '#10b981'; 
  btn.style.color = '#fff';
  
  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.style.background = ''; 
    this.reset();
  }, 1000);
});

const eduContainer = document.getElementById("education-container");

CONFIG.education.forEach(item => {
  const div = document.createElement("div");
  div.classList.add("edu-card");

  div.innerHTML = `
    <h3>${item.degree}</h3>
    <p>${item.college}</p>
    <span>${item.score} | ${item.year}</span>
  `;

  eduContainer.appendChild(div);
});