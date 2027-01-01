window.drawerNewChat = () => {
  window.closeAll?.();
  document.querySelector('[data-page="homePage"]')?.click();
  if(window.newChat) newChat();
  const chat = document.getElementById("chat");
  if(chat && !chat.querySelector(".hero")) location.reload();
  setTimeout(() => document.getElementById("msg")?.focus(), 300);
};