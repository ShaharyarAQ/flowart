export const defaultDiagram = `<?xml version="1.0" encoding="UTF-8"?>
    <definitions xmlns="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:omgdc="http://www.omg.org/spec/DD/20100524/DC" xmlns:omgdi="http://www.omg.org/spec/DD/20100524/DI" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" targetNamespace="" xsi:schemaLocation="http://www.omg.org/spec/BPMN/20100524/MODEL http://www.omg.org/spec/BPMN/2.0/20100501/BPMN20.xsd">
      <process id="sid-C3803939-0872-457F-8336-EAE484DC4A04" name="Customer" processType="None" isClosed="false" isExecutable="false">
        <extensionElements />
        <startEvent id="sid-D7F237E8-56D0-4283-A3CE-4F0EFE446138" name="Start">
          <outgoing>sid-7B791A11-2F2E-4D80-AFB3-91A02CF2B4FD</outgoing>
        </startEvent>
        <endEvent id="sid-E433566C-2289-4BEB-A19C-1697048900D2" name="Is informed">
          <incoming>sid-57EB1F24-BD94-479A-BF1F-57F1EAA19C6C</incoming>
        </endEvent>
      </process>
      <bpmndi:BPMNDiagram id="sid-74620812-92c4-44e5-949c-aa47393d3830">
        <bpmndi:BPMNPlane id="sid-cdcae759-2af7-4a6d-bd02-53f3352a731d" bpmnElement="sid-c0e745ff-361e-4afb-8c8d-2a1fc32b1424">
          <bpmndi:BPMNShape id="sid-E49425CF-8287-4798-B622-D2A7D78EF00B_gui" bpmnElement="sid-E49425CF-8287-4798-B622-D2A7D78EF00B">
            <omgdc:Bounds x="728" y="170" width="100" height="80" />
            <bpmndi:BPMNLabel labelStyle="sid-84cb49fd-2f7c-44fb-8950-83c3fa153d3b">
              <omgdc:Bounds x="695.9285736083984" y="162" width="83.14285278320312" height="36" />
            </bpmndi:BPMNLabel>
          </bpmndi:BPMNShape>
          <bpmndi:BPMNEdge id="sid-EE8A7BA0-5D66-4F8B-80E3-CC2751B3856A_gui" bpmnElement="sid-EE8A7BA0-5D66-4F8B-80E3-CC2751B3856A">
            <omgdi:waypoint x="493" y="210" />
            <omgdi:waypoint x="585" y="210" />
            <bpmndi:BPMNLabel>
              <omgdc:Bounds x="494" y="185" width="90" height="20" />
            </bpmndi:BPMNLabel>
          </bpmndi:BPMNEdge>
          <bpmndi:BPMNEdge id="sid-8B820AF5-DC5C-4618-B854-E08B71FB55CB_gui" bpmnElement="sid-8B820AF5-DC5C-4618-B854-E08B71FB55CB">
            <omgdi:waypoint x="635" y="210" />
            <omgdi:waypoint x="728" y="210" />
            <bpmndi:BPMNLabel labelStyle="sid-e0502d32-f8d1-41cf-9c4a-cbb49fecf581">
              <omgdc:Bounds x="642" y="185" width="16" height="12" />
            </bpmndi:BPMNLabel>
          </bpmndi:BPMNEdge>
          <bpmndi:BPMNEdge id="sid-7B791A11-2F2E-4D80-AFB3-91A02CF2B4FD_gui" bpmnElement="sid-7B791A11-2F2E-4D80-AFB3-91A02CF2B4FD">
            <omgdi:waypoint x="223" y="210" />
            <omgdi:waypoint x="275" y="210" />
            <bpmndi:BPMNLabel>
              <omgdc:Bounds x="204" y="185" width="90" height="20" />
            </bpmndi:BPMNLabel>
          </bpmndi:BPMNEdge>
          <bpmndi:BPMNEdge id="sid-4DC479E5-5C20-4948-BCFC-9EC5E2F66D8D_gui" bpmnElement="sid-4DC479E5-5C20-4948-BCFC-9EC5E2F66D8D">
            <omgdi:waypoint x="325" y="210" />
            <omgdi:waypoint x="393" y="210" />
            <bpmndi:BPMNLabel>
              <omgdc:Bounds x="314" y="185" width="90" height="20" />
            </bpmndi:BPMNLabel>
          </bpmndi:BPMNEdge>
          <bpmndi:BPMNEdge id="sid-57EB1F24-BD94-479A-BF1F-57F1EAA19C6C_gui" bpmnElement="sid-57EB1F24-BD94-479A-BF1F-57F1EAA19C6C">
            <omgdi:waypoint x="828" y="210" />
            <omgdi:waypoint x="901" y="210" />
            <bpmndi:BPMNLabel>
              <omgdc:Bounds x="820" y="185" width="90" height="20" />
            </bpmndi:BPMNLabel>
          </bpmndi:BPMNEdge>
          <bpmndi:BPMNShape id="StartEvent_0l6sgn0_di" bpmnElement="sid-D7F237E8-56D0-4283-A3CE-4F0EFE446138">
            <omgdc:Bounds x="187" y="192" width="36" height="36" />
            <bpmndi:BPMNLabel>
              <omgdc:Bounds x="182" y="229" width="46" height="24" />
            </bpmndi:BPMNLabel>
          </bpmndi:BPMNShape>
        </bpmndi:BPMNPlane>
      </bpmndi:BPMNDiagram>
    </definitions>`