import {
  Component,
  AfterViewInit,
  ElementRef,
  ViewChild,
  HostListener,
  OnDestroy,
  ChangeDetectionStrategy,
  NgZone,
} from '@angular/core';

@Component({
  selector: 'app-mouse-trail',
  standalone: true,
  templateUrl: './mouse-trail.component.html',
  styleUrl: './mouse-trail.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MouseTrailComponent implements AfterViewInit, OnDestroy {
  @ViewChild('mouseCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  private ctx!: CanvasRenderingContext2D | null;
  private sparks: Spark[] = [];
  private animationId: number = 0;
  private mouseX: number = 0;
  private mouseY: number = 0;

  constructor(private ngZone: NgZone) {}

  ngAfterViewInit() {
    this.initCanvas();
  }

  @HostListener('window:resize')
  onResize() {
    this.resizeCanvas();
  }

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(e: MouseEvent) {
    this.mouseX = e.clientX;
    this.mouseY = e.clientY;
    this.addSparks(3);
  }

  private initCanvas() {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d');
    this.resizeCanvas();

    this.ngZone.runOutsideAngular(() => {
      this.animate();
    });
  }

  private resizeCanvas() {
    const canvas = this.canvasRef.nativeElement;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  private addSparks(count: number) {
    for (let i = 0; i < count; i++) {
      this.sparks.push(new Spark(this.mouseX, this.mouseY));
    }
  }

  private animate() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    // Update and Draw Sparks
    for (let i = 0; i < this.sparks.length; i++) {
      this.sparks[i].update();
      this.sparks[i].draw(this.ctx);
    }

    // Connect sparks for "Lightning" effect
    this.drawLightning();

    // Remove dead sparks
    this.sparks = this.sparks.filter((spark) => spark.life > 0);

    this.animationId = requestAnimationFrame(() => this.animate());
  }

  private drawLightning() {
    if (!this.ctx) return;
    for (let i = 0; i < this.sparks.length; i++) {
      for (let j = i + 1; j < this.sparks.length; j++) {
        const dx = this.sparks[i].x - this.sparks[j].x;
        const dy = this.sparks[i].y - this.sparks[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 50) {
          // Connect only close sparks
          this.ctx.beginPath();
          this.ctx.strokeStyle = `rgba(56, 189, 248, ${
            Math.min(this.sparks[i].life, this.sparks[j].life) * 0.5
          })`;
          this.ctx.lineWidth = 1;
          this.ctx.moveTo(this.sparks[i].x, this.sparks[i].y);
          this.ctx.lineTo(this.sparks[j].x, this.sparks[j].y);
          this.ctx.stroke();
          this.ctx.closePath();
        }
      }
    }
  }

  ngOnDestroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }
}

class Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    // Fast random scatter
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 3 + 1;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.life = 1.0; // Life starts at 1
    // Electric colors: Cyan, Blue, White
    const colors = ['#38bdf8', '#0ea5e9', '#ffffff'];
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life -= 0.03; // Fade out speed
    this.vx *= 0.95; // Friction
    this.vy *= 0.95;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(56, 189, 248, ${this.life})`;
    ctx.fill();
    ctx.closePath();
  }
}
