const donatePopup = document.querySelector('#donate-popup');
const donateOpenBtns = document.querySelectorAll('.open-donate');
const donateCloseBtn = document.querySelector('#donate-close');
const donateTitle = document.querySelector('#donate-title');

if(donatePopup && donateOpenBtns.length){
  donateOpenBtns.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const caseName = btn.dataset.case; 
      donateTitle.textContent = caseName ? `Quyên góp cho ${caseName}` : 'Quyên góp cho Mái Ấm Mèo Nhỏ';
      donatePopup.classList.add('open');
    });
  });
  donateCloseBtn.addEventListener('click', ()=> donatePopup.classList.remove('open'));
  donatePopup.addEventListener('click', e=>{
    if(e.target === donatePopup) donatePopup.classList.remove('open'); 
  });
}

document.querySelectorAll('.copy-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    navigator.clipboard.writeText(btn.dataset.copy).then(()=>{
      const old = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check"></i>';
      setTimeout(()=> btn.innerHTML = old, 1200);
    });
  });
});

/*chatbox*/
const chatToggle = document.querySelector('.chat-toggle');
const chatbox = document.querySelector('.chatbox');
const chatClose = document.querySelector('.chat-close');
const chatBody = document.querySelector('.chat-body');
const chatInput = document.querySelector('.chat-input input');
const chatSend = document.querySelector('.chat-input button');
const chatSuggestBtns = document.querySelectorAll('.chat-suggest button');
 
if(chatToggle && chatbox){
  chatToggle.addEventListener('click', ()=> chatbox.classList.toggle('open'));
  if(chatClose) chatClose.addEventListener('click', ()=> chatbox.classList.remove('open'));
 
  function addMsg(text, who){
    const div = document.createElement('div');
    div.className = 'chat-msg ' + who;
    div.textContent = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
  }
 
  function botReply(text){
    const t = text.toLowerCase();
    if(t.includes('nhận nuôi') || t.includes('nhan nuoi'))
      return 'Bạn xem danh sách mèo cần nhận nuôi ở phần trên trang chủ nha! Bấm nút "Nhận nuôi" để điền form đăng ký.';
    if(t.includes('quyên góp') || t.includes('quyen gop') || t.includes('ủng hộ'))
      return 'Bạn bấm nút "Quyên góp" ở phần cứu trợ để xem thông tin chuyển khoản và mã QR nha.';
    if(t.includes('hotline') || t.includes('điện thoại') || t.includes('liên hệ') || t.includes('số'))
      return 'Hotline trạm: +8428 3897 2025. Giờ hoạt động 9h–17h tất cả các ngày trong tuần.';
    if(t.includes('địa chỉ') || t.includes('ở đâu'))
      return 'Trạm đặt tại: Phòng Cảnh sát hình sự, Số 9 Xa lộ Hà Nội, phường Tăng Nhơn Phú, TP.HCM.';
    if(t.includes('chào') || t.includes('hi') || t.includes('hello') || t.includes('xin chào'))
      return 'Chào bạn! Mình là Mochi 🐾, trợ lý của Mái Ấm Mèo Nhỏ. Bạn cần hỗ trợ gì nè?';
    if(t.includes('cảm ơn') || t.includes('thanks'))
      return 'Không có gì bạn ơi! Mèo cảm ơn bạn đã quan tâm 🐱';
    return 'Mình chưa hiểu rõ câu này lắm 😅 Bạn thử hỏi về "nhận nuôi", "quyên góp" hoặc "liên hệ" xem nha!';
  }
 
  function sendMessage(text){
    if(!text.trim()) return;
    addMsg(text, 'user');
    setTimeout(()=> addMsg(botReply(text), 'bot'), 400);
  }
 
  chatSend.addEventListener('click', ()=>{
    sendMessage(chatInput.value);
    chatInput.value = '';
  });
  chatInput.addEventListener('keydown', e=>{
    if(e.key === 'Enter'){
      sendMessage(chatInput.value);
      chatInput.value = '';
    }
  });
  chatSuggestBtns.forEach(btn=>{
    btn.addEventListener('click', ()=> sendMessage(btn.textContent));
  });
}
