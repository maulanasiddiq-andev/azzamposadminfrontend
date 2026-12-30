import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Loading } from '../../shared/loading/loading';
import { Navbar } from '../../shared/navbar/navbar';
import { mainMenu } from '../../core/config/main-menu';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, Loading, Navbar],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {
  readonly menu = mainMenu;
}