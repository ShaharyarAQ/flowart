import {
  AfterContentInit,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  ViewChild,
  OnInit
} from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { from, Observable } from 'rxjs';
import { ApiService } from 'src/services/api.service';
import { defaultDiagram } from './xml/diagram'

const BpmnJS = require('bpmn-js/dist/bpmn-modeler.production.min.js');

@Component({
  selector: 'app-drawingboard',
  templateUrl: "./drawingboard.component.html",
  styleUrls: ["./drawingboard.component.scss"]
})
export class DrawingboardComponent implements OnInit, AfterContentInit, OnDestroy {
  private bpmnJS;

  importError?: Error;

  @ViewChild('ref', { static: true }) private el!: ElementRef;
  downloadJsonHref: any;

  constructor(private apiService: ApiService) {
    this.bpmnJS = new BpmnJS();
    this.bpmnJS.on('import.done', (error: any) => {
      if (!error) this.bpmnJS.get('canvas').zoom('fit-viewport');
    });
  }

  public async import(event: any){
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.readAsText(file);
    reader.onload = () => {
      const fileData: any = JSON.parse(reader.result?.toString() || '{}');
      if(fileData?.xml){
        this.importDiagram(fileData.xml);
      } else{
        console.log("Invalid File!")
      }
    } 
  }

  public async save(){
    const designData = await this.bpmnJS.saveXML().then((e: any) => e);
    const data = this.apiService.saveDesign({
      xml: designData.xml,
      name: "random",
    })
    // TODO: Error Handling
  }

  public async export(){
    const xml = await this.bpmnJS.saveXML().then((e: any) => e);
    const json = JSON.stringify({ ...xml, date: new Date().toISOString() })
    
    const blob = new Blob([json], { type: 'text/json' });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${new Date().toISOString()}.json`;
    a.click();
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
