let textElement = document.querySelector("p");
let projectsEle = document.querySelector(".projects .main");

let phrases = ["abdalahad bakry tawfiq", "frontend developer"];
let index = 0;
let charIndex = 0;
let isDeleting = false;

let projects = [
  {
    img: "./imgs/projects/to-do-list.png",
    title: "to-do-list app",
    skills: ["html", "css", "js", "react js"],
    links: [
      {
        text: "demo",
        href: "https://abdalahad911.github.io/to-do-list-app/"
      },
      {
        text: "repo",
        href: "https://github.com/Abdalahad911/to-do-list-app"
      }
    ]
  },
  {
    img: "./imgs/projects/weather-app.png",
    title: "weather app",
    skills: ["html", "css", "js", "react js"],
    links: [
      {
        text: "demo",
        href: "https://abdalahad911.github.io/weather-app/"
      },
      {
        text: "repo",
        href: "https://github.com/Abdalahad911/weather-app"
      }
    ]
  },
  {
    img: "./imgs/projects//Dashboard.png",
    title: "Dashboard",
    skills: ["html", "css"],
    links: [
      {
        text: "demo",
        href: "https://abdalahad911.github.io/Dashboard1/"
      },
      {
        text: "repo",
        href: "https://github.com/Abdalahad911/Dashboard1"
      }
    ]
  },
  {
    img: "./imgs/projects/crud.png",
    title: "crud system",
    skills: ["html", "css", "js"],
    links: [
      {
        text: "demo",
        href: "https://abdalahad911.github.io/crud/"
      },
      {
        text: "repo",
        href: "https://github.com/Abdalahad911/crud"
      }
    ]
  },
  {
    img: "./imgs/projects/social.png",
    title: "social media platform",
    skills: ["html", "css", "js"],
    links: [
      {
        text: "demo",
        href: "https://abdalahad911.github.io/social-media/"
      },
      {
        text: "repo",
        href: "https://github.com/Abdalahad911/social-media"
      }
    ]
  },
  {
    img: "./imgs/projects/platform.png",
    title: "platform",
    skills: ["html", "css", "js"],
    links: [
      {
        text: "demo",
        href: "https://abdalahad911.github.io/platform/"
      },
      {
        text: "repo",
        href: "https://github.com/Abdalahad911/platform"
      }
    ]
  },
  {
    img: "./imgs/projects/iphone.png",
    title: "platform",
    skills: ["html", "css", "js"],
    links: [
      {
        text: "demo",
        href: "https://abdalahad911.github.io/iphone/"
      },
      {
        text: "repo",
        href: "https://github.com/Abdalahad911/iphone"
      }
    ]
  },
  {
    img: "./imgs/projects/moon.png",
    title: "moon",
    skills: ["html", "css", "js"],
    links: [
      {
        text: "demo",
        href: "https://abdalahad911.github.io/moon/"
      },
      {
        text: "repo",
        href: "https://github.com/Abdalahad911/moon"
      }
    ]
  },
  {
    img: "./imgs/projects/kasper.png",
    title: "kasper",
    skills: ["html", "css"],
    links: [
      {
        text: "demo",
        href: "https://abdalahad911.github.io/kasper/"
      },
      {
        text: "repo",
        href: "https://github.com/Abdalahad911/kasper"
      }
    ]
  },
  {
    img: "./imgs/projects/prayers.png",
    title: "moon",
    skills: ["html", "css", "js"],
    links: [
      {
        text: "demo",
        href: "https://abdalahad911.github.io/prayers/"
      },
      {
        text: "repo",
        href: "https://github.com/Abdalahad911/prayers"
      }
    ]
  }
];

function type() {
  let currentPhrase = phrases[index];

  // كتابة أو مسح حسب الحالة
  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  // عرض النص المقطوع حسب مؤشر الحروف
  textElement.textContent = currentPhrase.slice(0, charIndex);

  // التحكم في السرعة
  let typingSpeed = isDeleting ? 50 : 100;

  // عند الانتهاء من كتابة الجملة

  if (charIndex === currentPhrase.length) {
    isDeleting = true;
    typingSpeed = 1500; // وقت الانتظار قبل الحذف
  }

  // عند الانتهاء من الحذف
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    index = (index + 1) % phrases.length; // التبديل إلى الجملة التالية
    typingSpeed = 100; // وقت الانتظار قبل الكتابة من جديد
  }

  setTimeout(type, typingSpeed);
}

// بدء التأثير
type();

let burgerIcon = document.querySelector(" .header .links i");
let ul = document.querySelector(".header .links ul");
let show = "hidden";
burgerIcon.addEventListener("click", () => {
  if (show === "hidden") {
    ul.classList.remove("hidden");
    show = "block";
  } else {
    ul.classList.add("hidden");
    show = "hidden";
  }
});
window.onclick = (e) => {
  if (!e.target.classList.contains("burger-icon")) {
    ul.classList.add("hidden");
    show = "hidden";
  }
};
document.addEventListener("DOMContentLoaded", function () {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          if (entry.target.classList.contains("skills")) {
            increaseTape();
          }
          observer.unobserve(entry.target);
        } else {
          entry.target.classList.remove("show");
        }
      });
    },
    {
      root: null, // يعني viewport
      rootMargin: "-30% 0px -30% 0px", // يحدد المسافة التي يبدأ عندها التقاطع
      threshold: 0
    }
  );

  document.querySelectorAll(".section").forEach((section) => {
    observer.observe(section);
  });
  const skillsLink = document.querySelector(".skill-link a"); // رابط skills في الهيدر

  skillsLink.addEventListener("click", function (e) {
    e.preventDefault();

    if (window.innerWidth <= 768) {
      document
        .getElementById("skills-mobile")
        .scrollIntoView({ behavior: "smooth" });
    } else {
      document.getElementById("skills").scrollIntoView({ behavior: "smooth" });
    }
  });
});

function increaseTape() {
  let eles = document.querySelectorAll(".container-skills > div");

  eles.forEach((e) => {
    let deg = e.children[1].children[0];

    let tape = e.children[1].children[1];

    let width = 0;
    let left = 0;
    let inter = setInterval(() => {
      width++;
      left++;

      tape.style.width = width + "%";
      deg.style.left = `${left}%`;
      deg.textContent = `${left}%`;

      if (width == tape.dataset.tape.slice(0, 2)) {
        clearInterval(inter);
      }
    }, 10);
  });
}

let skillsMobileEle = document.querySelector(".skills-mobile .box");
if (skillsMobileEle) {
  skillsMobileEle.addEventListener("click", skillsMobile);
}
let hover = "hidden";
function skillsMobile() {
  if (hover === "hidden") {
    document.querySelector(
      ".skills-mobile .box"
    ).style.cssText = `transform: rotateY(180deg);`;
    increaseTape();
    hover = "show";
  } else if (hover == "show") {
    document.querySelector(
      ".skills-mobile .box"
    ).style.cssText = `transform: rotateY(0deg);`;
    hover = "hidden";
  }
}
for (let i = 0; i < projects.length; i++) {
  let project = document.createElement("div");
  project.classList.add("section");
  let img = document.createElement("img");
  img.src = projects[i].img;
  let title = document.createElement("h2");
  title.textContent = projects[i].title;
  let skillsCon = document.createElement("div");
  skillsCon.classList.add("skillsCon");

  let linksCon = document.createElement("div");
  linksCon.classList.add("linksCon");

  for (let j = 0; j < projects[i].skills.length; j++) {
    let skill = document.createElement("span");
    skill.textContent = projects[i].skills[j];

    skillsCon.append(skill);
  }
  for (let j = 0; j < projects[i].links.length; j++) {
    let linkCon = document.createElement("div");
    let link = document.createElement("a");
    let ii = document.createElement("i");
    ii.classList.add("fa-solid", "fa-arrow-up-right-from-square");

    link.target = "blank";
    link.href = projects[i].links[j].href;
    link.textContent = projects[i].links[j].text;

    link.append(ii);
    linkCon.append(link);
    linksCon.append(linkCon);
  }

  project.append(img, title, skillsCon, linksCon);
  projectsEle.append(project);
}
