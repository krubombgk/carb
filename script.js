function calculateCarbs() {
    const servings = parseFloat(document.getElementById('servings').value) || 0;
    const totalCarbs = parseFloat(document.getElementById('totalCarbs').value) || 0;
    const fiber = parseFloat(document.getElementById('fiber').value) || 0;
    const sugar = parseFloat(document.getElementById('sugar').value) || 0;
    const divisor = parseFloat(document.getElementById('foodType').value);

    // 1. คาร์โบไฮเดรตสุทธิต่อหน่วยบริโภค
    const netPerServing = Math.max(0, totalCarbs - fiber);
    
    // 2. คาร์โบไฮเดรตสุทธิทั้งผลิตภัณฑ์
    const totalNetCarbs = netPerServing * servings;

    // 3. น้ำตาลระบุรวมทั้งผลิตภัณฑ์
    const totalSugarSum = sugar * servings;
    
    // 4. คิดเป็นจำนวนคาร์บ
    const finalCarbs = totalNetCarbs / divisor;

    // 5. แปลงเป็นช้อนชาตามเกณฑ์ สสส. / กรมอนามัย (คิดน้ำตาล 1 ช้อนชา = 4 กรัม)
    const teaspoons = totalNetCarbs / 4;

    // แสดงผล
    document.getElementById('netPerServing').innerText = netPerServing.toFixed(1);
    document.getElementById('totalNetCarbs').innerText = totalNetCarbs.toFixed(1);
    document.getElementById('totalSugar').innerText = totalSugarSum.toFixed(1);
    document.getElementById('finalCarbs').innerText = finalCarbs.toFixed(2);
    document.getElementById('teaspoons').innerText = teaspoons.toFixed(1);
    
    document.getElementById('result').style.display = 'block';
}