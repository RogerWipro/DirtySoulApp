import { HttpClientModule } from '@angular/common/http';
import { ComponentsModule } from './../components/components.module';
import { FormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShowsComponent } from './shows.component';
import { IonicModule } from '@ionic/angular';
import { ShowsComponentRoutingModule } from './shows-routing.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ShowsComponentRoutingModule,
    ComponentsModule,
    HttpClientModule,
  ],
  declarations: [ShowsComponent],
})
export class ShowsModule {}
