import { read, readwithouterror,write } from "/firebase.js";
window.addEventListener("load", async () => {
    if (window.location.pathname === "/lessons") {
        showLoader();
        const user = localStorage.getItem("user");
        const username = user ? JSON.parse(user).name : null;
        const name = document.getElementById("user-name");
        name.innerText = username;
        const userId = user ? JSON.parse(user).userId : null;
        const completedLessons = await readwithouterror(`${userId}/completed`) || null;
        const web = document.getElementById("web-completed");
        const data = document.getElementById("data-completed");
        if (completedLessons) {
            const weblessons = completedLessons.web || null;
            const datalessons = completedLessons.data || null;
            if (weblessons) {
                const web_n = Object.entries(weblessons).filter(([_, value]) => value.score >= 50).length;
                if (web_n > 0 && web_n < 3) {
                    web.style.color = "orange";
                    web.innerHTML = `${web_n}/3 passed`;
                }
                else if (web_n == 3) {
                    web.style.color = "green";
                    web.innerHTML = `${web_n}/3 passed`;
                }
                else if (web_n == 0) {
                    web.style.color = "red";
                    web.innerHTML = `${web_n}/3 passed`;
                }
            }
            if (datalessons) {
                const data_n =  Object.entries(datalessons).filter(([_, value]) => value.score > 50).length;
                if (data_n > 0 && data_n < 3) {
                    data.style.color = "orange";
                    data.innerHTML = `${data_n}/3 passed`;
                }
                else if (data_n == 3) {
                    data.style.color = "green";
                    data.innerHTML = `${data_n}/3 passed`;
                }
                else if (data_n == 0) {
                    data.style.color = "red";
                    data.innerHTML = `${data_n}/3 passed`;
                }
            }

            const result = getWeakestSection(completedLessons);
            if (result && (result == "web" || result == "data")) {
                const href = gethref(result);
                showMessageBox("Weakest Section", `The section: ${result} is your weakest section. We have prepared an extra revisionary lesson for you to study. Do you want to improve your score?`, ["Yes", "No"],href);
            }
            else if (result && result != "web" && result != "data") {
                const href = gethref(result);
                showMessageBox("Weakest Lesson", `The lesson: ${result} is your weakest lesson. Do you want to improve your score?`, ["Yes", "No"],href);
            }
        }
        web.style.visibility = "visible";
        data.style.visibility = "visible";
        hideLoader();
    }
    else if (window.location.pathname === "/webdevelopment") {
        showLoader();
        const button = document.getElementById("web-revision");
        const tooltip = document.getElementById("myTooltip");
        const wrapper = document.getElementById("tooltipWrapper");
        wrapper.addEventListener("mouseenter", () => {
        if (button.disabled) {
            tooltip.classList.add("show");
        }
        });
        wrapper.addEventListener("mouseleave", () => {
        tooltip.classList.remove("show");
        });

        const user = localStorage.getItem("user");
        const userId = user ? JSON.parse(user).userId : null;
        const val = await readwithouterror(`${userId}/revision/web/extra`) || false;
        const revisionsection = document.getElementById("revision-content");
        if (val) {
            revisionsection.style.display = "block";
            revisionsection.style.visibility = "visible";
        }
        else{
            revisionsection.style.display = "none";
            revisionsection.style.visibility = "hidden";
        }
        const completedLessons = await readwithouterror(`${userId}/completed/web`) || null;
        if (completedLessons) {
            const count = Object.entries(completedLessons).length;
            const revisionBtn = document.getElementById("web-revision");
            if (count == 3) {
                revisionBtn.disabled = false;
                revisionBtn.addEventListener("click", () => {
                    window.location.href = "/quiz?section=web&subsection=revision";
                });
            }
            else{
                revisionBtn.disabled = true;
                revisionBtn.addEventListener("click", () => {
                    showMessageBox("Revision", "You need to complete all lessons to take the revision quiz.", ["Close"]);
                });
            }
        }
        else{
            const revisionBtn = document.getElementById("web-revision");
            revisionBtn.disabled = true;
            revisionBtn.addEventListener("click", () => {
                showMessageBox("Revision", "You need to complete all lessons to take the revision quiz.", ["Close"]);
            });
        }
        hideLoader();

    }
    else if (window.location.pathname === "/data"){
        showLoader();
        const button = document.getElementById("data-revision");
        const tooltip = document.getElementById("myTooltip");
        const wrapper = document.getElementById("tooltipWrapper");
        wrapper.addEventListener("mouseenter", () => {
        if (button.disabled) {
            tooltip.classList.add("show");
        }
        });
        wrapper.addEventListener("mouseleave", () => {
        tooltip.classList.remove("show");
        });

        const user = localStorage.getItem("user");
        const userId = user ? JSON.parse(user).userId : null;
        const val = await readwithouterror(`${userId}/revision/data/extra`) || false;
        const revisionsection = document.getElementById("revision-content");
        if (val) {
            revisionsection.style.display = "block";
            revisionsection.style.visibility = "visible";
        }
        else{
            revisionsection.style.display = "none";
            revisionsection.style.visibility = "hidden";
        }
        const completedLessons = await readwithouterror(`${userId}/completed/data`) || null;
        if (completedLessons) {
            const count = Object.entries(completedLessons).length;
            const revisionBtn = document.getElementById("data-revision");
            if (count == 3) {
                revisionBtn.disabled = false;
                revisionBtn.addEventListener("click", () => {
                    window.location.href = "/quiz?section=data&subsection=revision";
                });
            }
            else{
                revisionBtn.disabled = true;
                revisionBtn.addEventListener("click", () => {
                    showMessageBox("Revision", "You need to complete all lessons to take the revision quiz.", ["Close"]);
                });
            }
        }
        else{
            const revisionBtn = document.getElementById("data-revision");
            revisionBtn.disabled = true;
            revisionBtn.addEventListener("click", () => {
                showMessageBox("Revision", "You need to complete all lessons to take the revision quiz.", ["Close"]);
            });
        }
        hideLoader();
    }
});
document.addEventListener("click", (e) => {
    const dropdownMenu = document.getElementById("dropdown-menu");
    if (dropdownMenu && userBtn && !dropdownMenu.contains(e.target) && !userBtn.contains(e.target)) {
        dropdownMenu.classList.remove("show");
    }
});
const userBtn = document.getElementById("user-btn");
const dropdownMenu = document.getElementById("dropdown-menu");
if (userBtn && dropdownMenu) {
    userBtn.addEventListener("click", () => {
        dropdownMenu.classList.toggle("show");
    });
}
const logoutBtn = document.getElementById("logout-btn");
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("user");
        window.location.href = '/';
    });
}
const homeBtn = document.getElementById("home-btn");
if (homeBtn) {
    homeBtn.addEventListener("click", async () => {
        window.location.href = '/lessons';
    });
}
const backBtn = document.getElementById("back-btn");
if (backBtn) {
    backBtn.addEventListener("click", async () => {
        history.back();
    });
}

function showLoader() {
    document.getElementById("loader").style.display = "flex";
  }
  
  // Hide loader
  function hideLoader() {
    document.getElementById("loader").style.display = "none";
  }
  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = array[i];
      array[i] = array[j];
      array[j] = temp;
    }
    return array;
}
  function getWeakestSection(completed) {
    if (completed === null) {
      completed = {}; // No data
    }
    const sectionScores = {};
    if (completed.web){
        const lessons = completed.web;
        let totalScore = 0;
        let lessonCount = 0;
    
        Object.values(lessons).forEach((lesson) => {
            const score = lesson.score;
            if (typeof score === 'number') {
            totalScore += score;
            lessonCount++;
            }
        });
        if (lessonCount > 0) {
            sectionScores["web"] = totalScore / lessonCount;
        }
    }
    if (completed.data){
        const lessons = completed.data;
        let totalScore = 0;
        let lessonCount = 0;
    
        Object.values(lessons).forEach((lesson) => {
            const score = lesson.score;
            if (typeof score === 'number') {
            totalScore += score;
            lessonCount++;
            }
        });
        if (lessonCount > 0) {
            sectionScores["data"] = totalScore / lessonCount;
        }
    }
  
    const scoredSections = Object.keys(sectionScores);
    if (scoredSections.length === 0) {
        return null; // No data
    } else if (scoredSections.length === 1) {
        let lessons = null;
        if (scoredSections[0] == "web")
        {
            lessons = completed.web;
        } 
        else if (scoredSections[0] == "data")
        {
            lessons = completed.data;
        }
        const lessonCount = Object.keys(lessons).length;
        if (lessonCount == 1) {
            return Object.keys(lessons)[0]; // Only one section with lessons
        }
        else{
            let min = {name: "", score: Infinity};
            Object.entries(lessons).forEach(([key, value]) => {
                if (value.score <= min.score) {
                    min.name = key;
                    min.score = value.score;
                };
            });
            return min.name; // Only one section with lessons
        }
    } 
    else {
    // Compare averages and return the section with the lower score
        return sectionScores.web < sectionScores.data ? 'web' : 'data';
    }
}
function showMessageBox(title, message, buttons = ["Ok"],href) {
    document.getElementById("messageBoxTitle").innerText = title;
    document.getElementById("messageBoxMessage").innerHTML = message;

    const buttonsContainer = document.getElementById("messageBoxButtons");
    buttonsContainer.innerHTML = ""; // Clear previous buttons

    buttons.forEach(button => {
      const btn = document.createElement("button");
      btn.classList.add("msg-btn");

      switch (button.toLowerCase()) {
        case "ok":
          btn.classList.add("ok-btn");
          btn.innerText = "OK";
          btn.onclick = () => {
            closeMessageBox();
            history.back();
          };
          break;
        case "close":
          btn.classList.add("close-btn");
          btn.innerText = "Close";
          btn.onclick = () => {
            closeMessageBox();
          };
          break;
        case "yes":
            btn.classList.add("ok-btn");
            btn.innerText = "Yes";
            btn.onclick = async () => {
              closeMessageBox();
              const userId = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")).userId : null;
              await write(`${userId}/revision/${getNameFromHref(href.split("/")[1])}/extra`, true);
              window.location.href = href;
            };
            break;
        case "no":
            btn.classList.add("close-btn");
            btn.innerText = "No";
            btn.onclick = () => {
                closeMessageBox();
            };
            break;
        default:
            btn.innerText = button;
            btn.onclick = () => closeMessageBox();
        }
        buttonsContainer.appendChild(btn);
    });

    document.getElementById("messageBoxOverlay").style.display = "flex";
  }

  function closeMessageBox() {
    document.getElementById("messageBoxOverlay").style.display = "none";
  }
function gethref(param) {
    if (param == "web") {
        return "/webdevelopment";
    } else if (param == "data") {
        return "/data";
    } else if (param == "Reading and Writing Files") {
        return "/data/lesson?section=data&subsection=files";
    }
    else if (param == "Working with CSV and JSON") {
        return "/data/lesson?section=data&subsection=csv_json";
    } else if (param == "Using Databases in Python") {
        return "/data/lesson?section=data&subsection=databases";
    } else if (param == "Python Basics for Web") {
        return "/webdevelopment/lesson?section=web&subsection=basics";
    } else if (param == "Flask Web Framework") {
        return "/webdevelopment/lesson?section=web&subsection=flask";
    } else if (param == "Connecting to a Database with Flask") {
        return "/webdevelopment/lesson?section=web&subsection=database";
    }
    else{
        return "/lessons";
    }
}function getNameFromHref(href) {
    switch (href) {
        case "webdevelopment":
            return "web";
        case "data":
            return "data";
        default:
            return null;
    }
}
  
