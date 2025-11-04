// تابات التبديل
document.querySelectorAll('.tab-toggle').forEach(btn=>{
  btn.addEventListener('click', ()=> {
    document.querySelectorAll('.tab-toggle').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const id = btn.dataset.tab;
    document.querySelectorAll('.tab-panel').forEach(panel=> panel.classList.remove('active'));
    const target = document.getElementById(id);
    if(target) target.classList.add('active');
  });
});

// lazy show feedback on scroll
function revealFeedback(){
  document.querySelectorAll('.media-card').forEach(card=>{
    const r = card.getBoundingClientRect();
    if(r.top < window.innerHeight - 60) card.style.opacity = 1;
  });
}
window.addEventListener('scroll', revealFeedback);
window.addEventListener('load', revealFeedback);
