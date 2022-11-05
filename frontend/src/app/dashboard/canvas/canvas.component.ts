import {
  AfterContentInit,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  ViewChild,
  OnInit
} from '@angular/core';
import { from, Observable } from 'rxjs';
import { defaultDiagram } from './xml/diagram'

const BpmnJS = require('bpmn-js/dist/bpmn-modeler.production.min.js');

@Component({
  selector: 'app-canvas',
  templateUrl: "./canvas.component.html",
  styleUrls: ["./canvas.component.scss"]
})
export class CanvasComponent implements OnInit, AfterContentInit, OnDestroy {
  private bpmnJS;

  importError?: Error;

  @ViewChild('ref', { static: true }) private el!: ElementRef;

  constructor() {
    this.bpmnJS = new BpmnJS();
    this.bpmnJS.on('import.done', (error: any) => {
      if (!error) this.bpmnJS.get('canvas').zoom('fit-viewport');
    });
  }

  public export(){
    const a = this.bpmnJS.saveXML().then((e: any) => console.log(e.xml));
  }

  ngOnInit(): void {
    this.importDiagram(defaultDiagram);
  }

  ngAfterContentInit(): void {
    this.bpmnJS.attachTo(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.bpmnJS.destroy();
  }

  // Import a diagram in XML format
  private importDiagram(link: string): Observable<{ warnings: Array<any> }> {
    return from(this.bpmnJS.importXML(link) as Promise<{ warnings: Array<any> }>);
  }
}
