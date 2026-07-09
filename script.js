function surprise() {
    // 1. පණිවිඩය වෙනස් කිරීම
    const msgBox = document.querySelector('.message-box');
    msgBox.innerHTML = "<strong>Thank you for being my hero!</strong><br><br>අයියේ, ඔයාගේ මේ 35 වැනි උපන්දිනය දවසේ ඔයාට ලෝකයේ තියෙන හැම සතුටක්ම ලැබේවා කියලා ප්‍රාර්ථනා කරනවා!❤️";
    
    // 2. කේක් එකේ ඉටිපන්දම (හෝ කේක් icon එක) නිවූ බවක් පෙන්වීම
    const cake = document.querySelector('.cake');
    if (cake) {
        cake.innerText = "🎂💨 (නිවුනා!)";
        cake.style.opacity = "0.7";
    }
    
    // 3. බටන් එක අතුරුදහන් කිරීම
    const btn = document.querySelector('.surprise-btn');
    if (btn) {
        btn.style.display = 'none';
    }
    
    // 4. සුබ පැතුම් Alert එක
    alert("Happy 35th Birthday to my wonderful Brother! ඔයාට ගොඩක් ආදරෙයි!");
}