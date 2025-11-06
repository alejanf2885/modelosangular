import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { ListaProductosComponent } from "./components/lista.productos.component/lista.productos.component";
import { PadreCocheComponent } from "./components/padre.coche.component/padre.coche.component";
import { PadreDeporteComponent } from "./components/padre-deporte.component/padre-deporte.component";

const appRoutes: Routes = [
    { path: '', component: ListaProductosComponent },
    { path: 'coches', component: PadreCocheComponent },
    { path: 'deportes' , component: PadreDeporteComponent }
];

export const appRoutingProviders: any[] = [];
export const routing: ModuleWithProviders<any> = RouterModule.forRoot(appRoutes);