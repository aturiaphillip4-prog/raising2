document.getElementById('donate-btn').addEventListener('click', function() {
  const amount = document.getElementById('amount').value;
  const message = document.getElementById('message');
  
  if (amount >= 1000) {
    message.innerHTML = `To donate UGX ${amount}:<br>
    1. Dial *165*1# on MTN<br>
    2. Send to: 0785 338 701<br>
    3. Names: RAISING GIRLS`;
    message.style.color = 'green';
  } else {
    message.innerText = 'Please enter at least UGX 1,000';
    message.style.color = 'red';
  }
});