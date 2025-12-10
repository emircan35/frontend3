"use client";
import { useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function Home() {
  const [answers, setAnswers] = useState<number[]>(Array(54).fill(0));
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // 54 Soruluk Liste
  const questions = [
    "1. Tartışmalarımız kötüye gittiğinde birimiz özür dilerse konu kapanır.",
    "2. Zor zamanlarda bile farklılıklarımızı görmezden gelebileceğimizi biliyorum.",
    "3. Gerektiğinde tartışmalarımızı baştan alıp düzeltebiliriz.",
    "4. Eşimle bir konuyu tartışırken ona ulaşmak (iletişim kurmak) eninde sonunda işe yarar.",
    "5. Eşimle geçirdiğim zaman benim için özeldir.",
    "6. Evde partner olarak baş başa vaktimiz olmaz. (Ters)",
    "7. Biz bir aileden ziyade, aynı evi paylaşan iki yabancı gibiyiz. (Ters)",
    "8. Tatillerimizi eşimle geçirmekten keyif alırım.",
    "9. Eşimle seyahat etmekten keyif alırım.",
    "10. Çoğu hedefimiz eşimle ortaktır.",
    "11. Geleceğe baktığımda, eşimle uyum içinde olduğumuzu görüyorum.",
    "12. Eşimle kişisel özgürlük konusunda benzer değerlere sahibiz.",
    "13. Eşimle benzer eğlence anlayışına sahibiz.",
    "14. İnsanlar (çocuklar, arkadaşlar vb.) hakkındaki hedeflerimizin çoğu aynıdır.",
    "15. Eşimle hayallerimiz benzer ve uyumludur.",
    "16. Sevginin ne olması gerektiği konusunda eşimle uyumluyuz.",
    "17. Eşimle hayatta mutlu olmakla ilgili aynı görüşleri paylaşırız.",
    "18. Evliliğin nasıl olması gerektiği konusunda benzer fikirlere sahibiz.",
    "19. Evlilikte rollerin nasıl olması gerektiği konusunda benzer fikirlere sahibiz.",
    "20. Güven konusunda benzer değerlere sahibiz.",
    "21. Eşimin tam olarak nelerden hoşlandığını bilirim.",
    "22. Eşim hasta olduğunda nasıl ilgilenilmek istediğini bilirim.",
    "23. Eşimin en sevdiği yemeği bilirim.",
    "24. Eşimin hayatında ne tür streslerle karşı karşıya olduğunu söyleyebilirim.",
    "25. Eşimin iç dünyası hakkında bilgi sahibiyim.",
    "26. Eşimin temel kaygılarını bilirim.",
    "27. Eşimin şu anki stres kaynaklarının neler olduğunu biliyorum.",
    "28. Eşimin umutlarını ve dileklerini biliyorum.",
    "29. Eşimi çok iyi tanırım.",
    "30. Eşimin arkadaşlarını ve sosyal ilişkilerini bilirim.",
    "31. Eşimle tartışırken kendimi agresif hissederim.",
    "32. Tartışırken genellikle 'sen hep böylesin' veya 'sen asla yapmazsın' gibi ifadeler kullanırım.",
    "33. Tartışmalarımız sırasında olumsuz ifadeler kullanabilirim.",
    "34. Tartışmalarımız sırasında kırıcı ifadeler kullanabilirim.",
    "35. Tartışırken hakaret edebilirim.",
    "36. Tartışırken aşağılayıcı olabilirim.",
    "37. Eşimle tartışmalarımız sakin geçmez.",
    "38. Eşimin konuları açma tarzından nefret ederim.",
    "39. Kavgalar genellikle aniden patlak verir.",
    "40. Daha ne olduğunu anlamadan kavgaya başlarız.",
    "41. Eşimle bir şey hakkında konuşurken sakinliğim aniden bozulur.",
    "42. Tartışırken sadece ortamdan çıkar giderim ve tek kelime etmem.",
    "43. Genellikle ortamı biraz sakinleştirmek için sessiz kalırım.",
    "44. Bazen evden bir süreliğine ayrılmanın iyi olacağını düşünürüm.",
    "45. Eşimle tartışmaktansa sessiz kalmayı tercih ederim.",
    "46. Tartışmada haklı olsam bile karşı tarafı üzmemek için susarım.",
    "47. Tartışırken öfkemi kontrol edememekten korktuğum için sessiz kalırım.",
    "48. Tartışmalarımızda kendimi haklı hissederim.",
    "49. Suçlandığım şeylerle hiçbir ilgim yok.",
    "50. Aslında suçlandığım konularda suçlu olan ben değilim.",
    "51. Evdeki sorunlarda hatalı olan ben değilim.",
    "52. Eşime yetersizliğini söylemekten çekinmem.",
    "53. Tartışırken eşime yetersiz olduğu konuları hatırlatırım.",
    "54. Eşime beceriksizliğini söylemekten korkmam."
  ];

  const handleSliderChange = (index: number, value: string) => {
    const newAnswers = [...answers];
    newAnswers[index] = parseInt(value);
    setAnswers(newAnswers);
  };

  const analyze = async () => {
    setLoading(true);
    try {
      // -----------------------------------------------------------
      // BURAYA RENDER URL'İNİ YAPIŞTIR (Sonuna /analyze ekle)
      // Örnek: 'https://project-backend.onrender.com/analyze'
      const apiUrl = 'https://backend-repo-1-locc.onrender.com/analyze'; 
      // -----------------------------------------------------------

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ values: answers }),
      });
      
      if (!response.ok) throw new Error("Backend hatası");
      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert("Sunucuya bağlanılamadı. Backend URL'sini kontrol edin veya Render'ın uyanmasını bekleyin.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 font-sans text-gray-800">
      <h1 className="text-3xl font-bold text-center text-blue-900 mb-2">İlişki Analiz Sistemi</h1>
      
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-lg">
        {questions.map((q, i) => (
          <div key={i} className="mb-6 border-b pb-4">
            <label className="block text-gray-800 font-medium mb-2">{q}</label>
            <div className="flex items-center gap-4">
              <input 
                type="range" min="0" max="4" value={answers[i]} 
                onChange={(e) => handleSliderChange(i, e.target.value)}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <span className="font-bold text-blue-600 w-6">{answers[i]}</span>
            </div>
            <div className="flex justify-between text-xs text-gray-400">
              <span>0 (Asla)</span><span>4 (Her Zaman)</span>
            </div>
          </div>
        ))}

        <button 
          onClick={analyze} disabled={loading}
          className="w-full mt-4 bg-blue-600 text-white py-4 rounded-lg font-bold hover:bg-blue-700 transition"
        >
          {loading ? "Hesaplanıyor..." : "Analiz Et 🚀"}
        </button>
      </div>

      {result && (
        <div className="max-w-3xl mx-auto mt-8 bg-white p-6 rounded-xl shadow-lg border-t-4 border-blue-500">
          <h2 className="text-2xl font-bold mb-4">Sonuçlar</h2>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-blue-50 rounded-lg text-center">
              <div className="text-sm text-gray-500">Zeta (Denge)</div>
              <div className="text-3xl font-bold text-blue-800">{result.zeta}</div>
            </div>
            <div className={`p-4 rounded-lg text-center ${result.is_unstable ? 'bg-red-50' : 'bg-green-50'}`}>
              <div className="text-sm text-gray-500">Durum</div>
              <div className={`text-2xl font-bold ${result.is_unstable ? 'text-red-600' : 'text-green-600'}`}>
                {result.is_unstable ? "KARARSIZ" : "KARARLI"}
              </div>
            </div>
          </div>
          <div className="h-64">
            <Line 
              data={{
                labels: result.plot_data.time.map((t:any) => t.toFixed(1)),
                datasets: [{
                  label: 'İlişki Tatmini',
                  data: result.plot_data.amplitude,
                  borderColor: 'rgb(37, 99, 235)',
                  backgroundColor: 'rgba(37, 99, 235, 0.1)',
                  fill: true,
                  pointRadius: 0
                }]
              }}
              options={{ maintainAspectRatio: false, responsive: true }}
            />
          </div>
        </div>
      )}
    </div>
  );
}