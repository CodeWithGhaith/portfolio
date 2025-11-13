/*=============== SHOW SIDEBAR ===============*/

/*===== SIDEBAR SHOW =====*/
/* Validate If Constant Exists */

/*===== SIDEBAR HIDDEN =====*/
/* Validate If Constant Exists */

/*=============== SKILLS TABS ===============*/
const tabs = document.querySelectorAll("[data-target]"),
  tabContent = document.querySelectorAll("[data-content]");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = document.querySelector(tab.dataset.target);

    tabContent.forEach((content) => {
      content.classList.remove("skills__active");
    });
    tabs.forEach((t) => t.classList.remove("skills__active"));

    tab.classList.add("skills__active");
    target.classList.add("skills__active");

    animateSkills(target);
  });
});

function animateSkills(container) {
  const skills = container.querySelectorAll(".skills__data");

  skills.forEach((skill) => {
    const bar = skill.querySelector(".skills__percentage");
    const number = skill.querySelector(".skills__number");
    const targetPercent = parseInt(skill.dataset.percentage);
    let current = 0;
    bar.style.width = "0%";
    number.textContent = "0%";

    setTimeout(() => {

        bar.style.width = `${targetPercent}%`;

      const counter = setInterval(() => {
        if (current < targetPercent) {
          current++;
          number.textContent = current + "%";
        } else {
          clearInterval(counter);
        }
      }, 30);
    }, 200);
  });
}
window.addEventListener("DOMContentLoaded", () => {
  const defaultTab = document.querySelector(".skills__header.skills__active");
  const defaultContent = document.querySelector(
    defaultTab.dataset.target
  )
    ? document.querySelector(defaultTab.dataset.target)
    : null;
    
    if (defaultContent) {
    animateSkills(defaultContent);
  }
});


/*=============== MIXITUP FILTER PORTFOLIO ===============*/
var mixerPortfolio = mixitup('.work__container', {
  selectors: {
    target: '.work__card',
  },
  animation: {
    duration: 300
  }
});
/*===== Link Active Work =====*/
const linkWork = document.querySelectorAll('.work__item');

function activeWork() {
  linkWork.forEach(l => l.classList.remove('active-work'));
  this.classList.add('active-work');
}
linkWork.forEach(l => l.addEventListener('click', activeWork));

/*===== Work Popup =====*/
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("work__button")) {
    togglePortfolioPopup();
    portfolioItemDetails(e.target.parentElement);
  }
});

function togglePortfolioPopup() {
  document.querySelector(".portfolio__popup").classList.toggle("open");
}

document.querySelector(".portfolio__popup-close").addEventListener("click", togglePortfolioPopup);
function portfolioItemDetails(portfolioItem) {
  document.querySelector(".pp__thumbnail img").src = portfolioItem.querySelector(".work__img").src;
  document.querySelector(".portfolio__popup-subtitle").innerHTML = portfolioItem.querySelector(".work__title").innerHTML;
  document.querySelector(".portfolio__popup-body").innerHTML = portfolioItem.querySelector(".work__description").innerHTML;
  
}

/*=============== INPUT ANIMATION ===============*/
const inputs = document.querySelectorAll(".input");

function focusFunc() {
  let parent = this.parentNode;
  parent.classList.add("focus");
}

function blurFunc() {
  let parent = this.parentNode;
  if (this.value === "") {
    parent.classList.remove("focus");
  }
}

inputs.forEach((input) => {
  input.addEventListener("focus", focusFunc);
  input.addEventListener("blur", blurFunc);
});

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]')

window.addEventListener('scroll', navHighlighter)

function navHighlighter() {

  let scrollY = window.pageYOffset

  sections.forEach(current => {
    const sectionHeight = current.offsetHeight
    const sectionTop = current.offsetTop - 50;
    sectionId = current.getAttribute('id')

    if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.add('active-link')
    } else {
      document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.remove('active-link')
    }
  })
}
// jQuery مش لازم، pure JS
document.querySelectorAll('.services__content').forEach(card => {
    const button = card.querySelector('.services__button');
    const modal = card.querySelector('.services__modal');

    if(button && modal){
        button.addEventListener('click', () => {
            modal.classList.add('show');
            modal.style.display = 'block';
        });

        // Click outside modal content closes modal
        modal.addEventListener('click', (e) => {
            if(e.target === modal){
                modal.classList.remove('show');
                setTimeout(() => modal.style.display = 'none', 400);
            }
        });
    }
});
;
/*=============== Handle WhatsApp button click ===============*/
  // WhatsApp Button
  document.getElementById('waBtn').addEventListener('click', function () {
    const phone = '21693839729';
    const rawMessage = "Bonjour ! Je vous contacte via votre site web concernant vos services. Merci d'avance pour votre réponse.";
    const message = encodeURIComponent(rawMessage);
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  });
    // Messenger Button
  document.getElementById('messengerBtn').addEventListener('click', function () {
    const messengerLink = 'https://m.me/Triaa.Ghaith'; 
    window.open(messengerLink, '_blank');
  });

  // Email Button
  document.getElementById('emailBtn').addEventListener('click', function () {
    const email = 'ghaith.triaa.dev@gmail.com';
    const subject = encodeURIComponent('Contact via votre site web');
    const body = encodeURIComponent('Bonjour, je vous contacte à propos de vos services.');
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  });
  // C.V Button
    document.getElementById('cvBtn').addEventListener('click', function() {
    const cvLink = 'assets/files/GhaithTriaa_CV.pdf'; 
    window.open(cvLink, '_blank');
  });
const button = document.getElementById('sendMessageBtn');
const snackbar = document.getElementById('snackbar');

button.addEventListener('click', () => {
    // Add show class
    snackbar.classList.add('show');

    // Remove after 3 seconds
    setTimeout(() => {
        snackbar.classList.remove('show');
    }, 3000);
});


