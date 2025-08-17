function sendMessage(){
    const input = document.getElementById('messageInput');
    const chatBody = document.getElementById('chatBody');

    if(input.ariaValueMax.trim() === '')
        return;
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';
    messageDiv.textContent = input.value;

    chatBody.appendChild(messageDiv);
    chatBody.scrollTop = chatBody.scrollHeight;

    input.value = '';
}