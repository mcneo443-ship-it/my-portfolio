// alert('hello');


const observer = new IntersectionObserver((entries)=> {
    entries.forEach((entry) =>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }else{
            entry.target.classList.remove("show")
        }
    })
}, {})
const todoElements = document.querySelectorAll('.todo')
todoElements.forEach(el => observer.observe(el))

const todoFade = document.querySelectorAll('.todo-fade')
todoFade.forEach(el => observer.observe(el))



const survey = document.getElementById('survey');
const surveyClass = "animate__animated";

survey.addEventListener('mouseenter', () =>{
    survey.classList.remove("animate__animated");
});

survey.addEventListener('mouseleave', () =>{
    survey.classList.add("animate__animated");
});