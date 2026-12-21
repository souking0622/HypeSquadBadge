let house_id = (1,2,3);

fetch("https://discord.com/api/v9/hypesquad/online", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "自分のtoken"
  },
  body: JSON.stringify({ house_id: house_id })
}).then(response => {
  if (response.ok) {
    console.log("✅ 正常に完了しました");
  } else {
    response.text().then(text => console.error("❌ エラーが出ました:", text));
  }
});
