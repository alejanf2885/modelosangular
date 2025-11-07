import { ServiceComics } from './../../../services/service.comics';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import Comic from '../../models/Comic';

@Component({
  selector: 'app-libreria',
  standalone: false,
  templateUrl: './libreria.component.html',
  styleUrl: './libreria.component.css',
})
export class LibreriaComponent implements OnInit {
  public comics!: Array<Comic> ;
  public comicFavorito!: Comic;
  @ViewChild('cajaNombre') cajaNombre!: ElementRef;
  @ViewChild('cajaImagen') cajaImagen!: ElementRef;
  @ViewChild('cajaDescripcion') cajaDescripcion!: ElementRef;

  constructor(private _service: ServiceComics) {}

  ngOnInit(): void {
    this.comics = this._service.getComics();
  }

  createComic(): void {
    const nombre = this.cajaNombre.nativeElement.value;
    const imagen = this.cajaImagen.nativeElement.value;
    const descripcion = this.cajaDescripcion.nativeElement.value;
    const nuevoComic = new Comic(nombre, imagen, descripcion);
    console.log(nuevoComic);
    this.comics.push(nuevoComic);
  }

  seleccionarFavorito(comic: Comic): void {
    this.comicFavorito = comic;
  }

  deleteComic(index: number): void {
    this.comics.splice(index, 1);
  }
}
