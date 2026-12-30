import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideMenu } from '../../shared/side-menu/side-menu';
import { adminMenu } from '../../core/config/admin-menu';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, SideMenu],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.scss',
})
export class AdminLayout {
  readonly menu = adminMenu;
}