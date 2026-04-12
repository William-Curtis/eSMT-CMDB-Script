###### **\[Setup]**

Open Chrome

Right click on a black area on the webpage and click "**Inspect**" (Alternatively, use **Control + Shift + I**) (This is called **DevTools**)

Navigate to the "**Sources**" tab

(If the Sources tab is not visible, it is an issue with scaling. You can either:

  1. Make the DevTools section bigger.

  2. If there is icons beside the current tab, hover over them until you find one that is labeled "Sources"

  3. If there is an arrow beside the current tab, click it and select "Sources" from the dropdown)

Under "**Sources**", Navigate to "**Snippets**"

(Similarly to the previous step, you can either:

  1. Make the section to the left, under "Sources", bigger.

  2. If there is an arrow beside the current tab under "Sources", click it and select "**Snippets**" from the dropdown)

Click "**New snippet**"

Rename it to whatever you wish (the rest of this document will refer to this as the **snippet**)

Drag the "**eSMT Bulk Location.js**" file from the library into the open area to the right of the snippet

If there is an "\*" in the name of the snippet, it indicates that it needs to be **saved**. (Use **Control + S**)



###### **\[How to Use]**

Navigate to **eSMT CMDB Advanced Search**

Right click on a black area on the webpage and click "**Inspect**" (Alternatively, use **Control + Shift + I**)

Navigate to the "**Sources**" tab

(If the Sources tab is not visible, it is an issue with scaling. You can either:

  1. Make the DevTools section bigger.

  2. If there is icons beside the current tab, hover over them until you find one that is labeled "Sources"

  3. If there is an arrow beside the current tab, click it and select "Sources" from the dropdown)

Under "**Sources**", Navigate to "**Snippets**"

(Similarly to the previous step, you can either:

  1. Make the section to the left, under "Sources", bigger.

  2. If there is an arrow beside the current tab under "Sources", click it and select "**Snippets**" from the dropdown)

If you do not see code in the open area beside the snippet, click on the snippet

**Set Location:**	The third to sixth lines of code indicate what **location** the eSMT should **filter** for.

 		(e.g. var site\_search = "361 UNIVERSITY AVENUE FLOOR 3" **filters** for devices at the 361 University floor 3 **location**)

 		(e.g. var company\_search = "" will **not filter** for company)

**Device Types:**	The Script will search for device types listed in var **ci\_type**.

 		(var ci\_type = new Array("PC", "Monitor", "Printer") will search for **PC**s, **Monitor**s, and **Printer**s)

**Settings:**	To **enable/disable** a setting, set the corresponding variable to **true or false**.

 		(e.g. "var skip\_disposed\_or\_down = true;" enables the setting)

 		**excel\_format:** When enabled, the output will be in a column format meant to be **copy and pasted directly into excel**

 		**skip\_disposed\_or\_down:** When enabled, it will **skip** any device which status is **"Disposed" or "Down"**

**Retrieved Data:**	To retrieve a piece of data, set the corresponding variable to **true**

 		(e.g. To retrieve the device name, status, site, and room data:

 		    var ci\_name = true;

 		    var ci\_status = true;

 		    var site = true;

 		    var room = true;)

**Run the Script:**	Right click on the snippet and select **"Run"**



**Last Updated:** 2026-04-08

