import { NgModule } from '@angular/core';
import { OverlayModule } from '@angular/cdk/overlay';
import { PortalModule } from '@angular/cdk/portal';
import { MatSlidePanelContainer } from './mat-slide-panel-container';


@NgModule({
  declarations: [MatSlidePanelContainer],
  imports: [
    OverlayModule,
    PortalModule
  ],
  exports: [MatSlidePanelContainer]
})
export class MatSlidePanelModule { }
