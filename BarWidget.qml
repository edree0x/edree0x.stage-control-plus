import QtQuick
import Quickshell
import qs.Ui

// Stage Control Plus's icon in the Omarchy bar. Click for its settings, right-click
// to open the stage, middle-click for App Exposé.
//
// For Omarchy this icon is also Stage Control Plus's on switch: a third-party plugin
// is on while its entry is in the bar. To keep Stage Control Plus but lose the icon,
// turn off "Show Stage Control Plus in the top bar" in its settings; the icon then
// takes no space.
BarWidget {
  id: root
  moduleName: "edree0x.stage-control-plus"

  readonly property var service: bar && bar.shell && typeof bar.shell.serviceFor === "function"
    ? bar.shell.serviceFor("edree0x.stage-control-plus") : null
  readonly property bool wanted: !service || !service.settings || service.settings.barIcon !== false

  visible: wanted
  implicitWidth: wanted ? button.implicitWidth : 0
  implicitHeight: wanted ? button.implicitHeight : 0

  WidgetButton {
    id: button
    anchors.fill: parent
    bar: root.bar
    // Material Design "view dashboard": windows of different sizes, spread out.
    text: String.fromCodePoint(0xf056e)
    tooltipText: "Stage Control Plus · click: settings, middle: App Exposé"
    pressFeedbackButtons: Qt.LeftButton | Qt.MiddleButton
    onPressed: function(button) {
      if (button === Qt.MiddleButton) {
        Quickshell.execDetached(["/usr/bin/omarchy-shell", "stage-control-plus", "expose"])
        return
      }
      Quickshell.execDetached(["/usr/bin/omarchy-shell", "stage-control-plus", "settings"])
    }
  }
}
