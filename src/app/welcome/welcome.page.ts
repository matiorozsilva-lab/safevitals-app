import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { NavController, AnimationController, IonContent } from '@ionic/angular';

@Component({
  selector: 'app-welcome',
  template: `
    <ion-content #content class="page-login">
      <div class="bg-image">
        <h1 class="title">Safe Vitals</h1>
        <ion-button expand="block" class="welcome-button" (click)="goToLogin()">Bienvenido</ion-button>
      </div>
    </ion-content>
  `,
  styleUrls: ['./welcome.page.scss'],
})
export class WelcomePage implements AfterViewInit {
  @ViewChild('content', { static: false }) content!: IonContent;

  constructor(
    private navCtrl: NavController,
    private animationCtrl: AnimationController
  ) {}

  ngAfterViewInit() {
    // Asegurarse de que content esté inicializado
    console.log('Content initialized:', this.content);
  }

  async goToLogin() {
    if (!this.content) {
      console.error('Content is not initialized');
      await this.navCtrl.navigateForward('/login');
      return;
    }

    try {
      const element = await this.content.getScrollElement();
      const animation = this.animationCtrl
        .create()
        .addElement(element)
        .duration(300)
        .iterations(1)
        .fromTo('transform', 'translateY(0)', 'translateY(-100%)')
        .fromTo('opacity', '1', '0');

      await animation.play();
      await this.navCtrl.navigateForward('/login');
    } catch (error) {
      console.error('Error during animation:', error);
      await this.navCtrl.navigateForward('/login');
    }
  }
}