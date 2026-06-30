import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonContent, IonHeader, IonSpinner, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { Api } from '../services/api';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.page.html',
  styleUrls: ['./portfolio.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonSpinner, IonTitle, IonToolbar, CommonModule, FormsModule, IonCard, IonCardContent, IonCardHeader, IonCardTitle],
})
export class PortfolioPage implements OnInit {

  posts: any[] = [];
  loading=false;

  constructor(private api: Api) { }

  async ngOnInit() {
    try {
      this.loading=true;
      this.posts = await this.api.getPosts();
      this.loading=false;
    } catch (error) {
      console.error(error);
      this.loading=false;
    }

    try {

  } catch (error) {
    console.error(error);
  }

  }
}
