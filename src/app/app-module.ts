import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';
import { ListaProductosComponent } from './components/lista.productos.component/lista.productos.component';
import { appRoutingProviders, routing } from './app.routing';
import { FormsModule } from '@angular/forms';
import { HijoCocheComponent } from './components/hijo.coche.component/hijo.coche.component';
import { PadreCocheComponent } from './components/padre.coche.component/padre.coche.component';
import { HijoDeporteComponent } from './components/hijo-deporte.component/hijo-deporte.component';
import { PadreDeporteComponent } from './components/padre-deporte.component/padre-deporte.component';
import { ComicComponent } from './components/comic.component/comic.component';
import { LibreriaComponent } from './components/libreria.component/libreria.component';
import { ServiceComics } from '../services/service.comics';
import { provideHttpClient } from '@angular/common/http';

@NgModule({
  declarations: [
    App,
    ListaProductosComponent,
    HijoCocheComponent,
    PadreCocheComponent,
    HijoDeporteComponent,
    PadreDeporteComponent,
    ComicComponent,
    LibreriaComponent,
    
  ],
  imports: [
    BrowserModule,
    routing,
    FormsModule,

],
  providers: [
    provideHttpClient(),
    provideBrowserGlobalErrorListeners(),
    ServiceComics,
    appRoutingProviders,
    
  ],
  bootstrap: [App]
})
export class AppModule { }
