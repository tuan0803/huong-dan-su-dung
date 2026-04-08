// Thay URL và Key thật của bạn vào đây để lấy mã
var url = "https://uhfnwizlrbhugiolhrsv.supabase.co";
var key = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVoZm53aXpscmJodWdpb2xocnN2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUxNjM1OTYsImV4cCI6MjA5MDczOTU5Nn0.R_vZVziXvxaGkMiwwFRH2U_V_QSpvI7Y-FgVuT5Dd74";

console.log("Mã cho URL:", btoa(url).split('').reverse().join(''));
console.log("Mã cho Key:", btoa(key).split('').reverse().join(''));
