console.log("Portfolio Loaded");

const projects = document.querySelectorAll(".project");

projects.forEach(project=>{
    project.addEventListener("mouseover",()=>{
        project.style.transform="scale(1.03)";
        project.style.transition="0.3s";
    });

    project.addEventListener("mouseout",()=>{
        project.style.transform="scale(1)";
    });
});