function setup() {
  createCanvas(400, 200);
  noStroke();
  
  // 定义起始颜色和结束颜色
  let startColor = color(255, 0, 0);   // 红色
  let endColor = color(0, 0, 255);     // 蓝色
  
  // 绘制水平渐变
  for (let x = 0; x < width; x++) {
    // 计算当前x位置的渐变比例 (0到1之间)
    let amt = map(x, 0, width - 1, 0, 1);
    
    // 使用lerpColor混合两种颜色
    let gradientColor = lerpColor(startColor, endColor, amt);
    
    // 设置填充色并绘制1像素宽的矩形
    fill(gradientColor);
    rect(x, 0, 1, height);
  }
}