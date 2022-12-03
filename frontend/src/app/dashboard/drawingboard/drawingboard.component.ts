import {
  AfterContentInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  OnInit
} from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { from, Observable } from 'rxjs';
import { ApiService } from 'src/services/api.service';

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

  designId!: String;
  designName!: String;

  constructor(
    private apiService: ApiService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar,
  ) {
    // Initialize BPMN
    this.bpmnJS = new BpmnJS();
    this.bpmnJS.on('import.done', (error: any) => {
      if (!error) this.bpmnJS.get('canvas').zoom('fit-viewport');
    });
  }

  public async import(event: any) {
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.readAsText(file);
    reader.onload = () => {
      const fileData: any = JSON.parse(reader.result?.toString() || '{}');
      if (fileData?.xml) {
        this.importDiagram(fileData.xml);
      } else {
        console.log("Invalid File!")
      }
    }
  }

  public async save() {
    const designData = await this.bpmnJS.saveXML().then((e: any) => e);
    const data: any = await this.apiService.updateDesign({
      xml: designData.xml,
      name: this.designName,
      designId: this.designId,
    })
    if (data.status === "Updated") {
      this.snackBar.open("Design saved");
    } else {
      this.snackBar.open("Unable to save design")
    }
  }

  public async export() {
    const xml = await this.bpmnJS.saveXML().then((e: any) => e);
    const json = JSON.stringify({ ...xml, date: new Date().toISOString() })

    const blob = new Blob([json], { type: 'text/json' });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${new Date().toISOString()}.json`;
    a.click();
  }

  public async exportAsSvg() {
    const svg = await this.bpmnJS.saveSVG().then((e: any) => e);
    const blob = new Blob([svg.svg], { type: 'image/svg' });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${new Date().toISOString()}.svg`;
    a.click();
  }

  async ngOnInit() {
    // Get Design ID
    this.route.queryParams
      .subscribe(async params => {
        if (!params['designId']) {
          this.snackBar.open("Design not found");
          this.router.navigate(['/designs']);
        } else {
          this.designId = params['designId'];
          console.log(this.designId);
          const design: any = await this.apiService.getDesign({ designId: this.designId });

          if (!design.xml) {
            this.snackBar.open("Design not found");
            this.router.navigate(['/designs']);
          }
          this.designName = design.name;
          this.importDiagram(design.xml);
        }
      });
  }

  ngAfterContentInit(): void {
    this.bpmnJS.attachTo(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.designName = '';
    this.bpmnJS.destroy();
  }

  // Import a diagram in XML format
  private importDiagram(link: string): Observable<{ warnings: Array<any> }> {
    return from(this.bpmnJS.importXML(link) as Promise<{ warnings: Array<any> }>);
  }
}
