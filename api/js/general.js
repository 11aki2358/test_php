/****************************************************
  back to top ボタンを押すと、トップに戻れる
  
  https://dtnavi.tcdigital.jp/cat_system/language_213/
  *****************************************************/

// scripts.js
document.addEventListener('DOMContentLoaded', function () {
  var scrollTopButton = document.getElementById('back-to-top');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
      scrollTopButton.style.display = 'block';
    } else {
      scrollTopButton.style.display = 'none';
    }
  });

  scrollTopButton.addEventListener('click', function () {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});

