// List of Computers (OPS- / ON / Serial Number)
var devices = new Array("", "", "")
// Settings
var excel_format = true;
var skip_disposed_or_down = false;
// CI Name / Description
var ci_name = true;
var description = true;
//  CI Information
var ci_id = true;
var tag_number = true;
var serial_number = true;
var part_number = true;
var supported = true;
var company = true;
var ci_status = true;
var status_reason = true;
// Product Categorization
var tier1 = true;
var tier2 = true;
var tier3 = true;
var product_name = true;
var model_version = true;
var manufacturer = true;
var supplier_name = true;
// Location
var region = true;
var site_group = true;
var site = true;
var floor = true;
var room = true;
// Lifecycle
var received_date = true;
var installation_date = true;
var available_date = true;
var return_date = true;
var disposal_date = true;
var last_scan_date = true;
var warranty_expiry_date = true;
var RO_end_date = true;
// Owner Information
var owner_name = true;
var owner_contact = true;
// People
var allocated_to = true;
var used_by = true;
var supported_by = true;
// Notes
var notes = true;

// Timeout 
var timeoutduration = 5;
// In Seconds

/*
                        Script Starts Here!
    Do not edit anything below unless you know what you are doing.
*/

function delay(time) {
    return new Promise(resolve => setTimeout(resolve, time))
}

// Excel Format - Table Headers
if (excel_format) {
    let output = "\tDevice"
    if (ci_name) {
        output += "\tCI Name"
    }
    if (description) {
        output += "\tCI Description"
    }
    if (ci_id) {
        output += "\tCI ID"
    }
    if (tag_number) {
        output += "\tTag Number"
    }
    if (serial_number) {
        output += "\tSerial Number"
    }
    if (part_number) {
        output += "\tPart Number"
    }
    if (supported) {
        output += "\tSupported"
    }
    if (company) {
        output += "\tCompany"
    }
    if (ci_status) {
        output += "\tStatus"
    }
    if (status_reason) {
        output += "\tStatus Reason"
    }
    if (tier1) {
        output += "\tTier 1"
    }
    if (tier2) {
        output += "\tTier 2"
    }
    if (tier3) {
        output += "\tTier 3"
    }
    if (product_name) {
        output += "\tProduct Name"
    }
    if (model_version) {
        output += "\tModel/Version"
    }
    if (manufacturer) {
        output += "\tManufacturer"
    }
    if (supplier_name) {
        output += "\tSupplier Name"
    }
    if (region) {
        output += "\tRegion"
    }
    if (site_group) {
        output += "\tSite Group"
    }
    if (site) {
        output += "\tSite"
    }
    if (floor) {
        output += "\tFloor"
    }
    if (room) {
        output += "\tRoom"
    }
    if (received_date) {
        output += "\tReceived Date"
    }
    if (installation_date) {
        output += "\tInstallation Date"
    }
    if (available_date) {
        output += "\tAvailable Date"
    }
    if (return_date) {
        output += "\tReturn Date"
    }
    if (disposal_date) {
        output += "\tDisposal Date"
    }
    if (last_scan_date) {
        output += "\tLast Scan Date"
    }
    if (warranty_expiry_date) {
        output += "\tWarranty Expiry Date"
    }
    if (RO_end_date) {
        output += "\tRO End Date"
    }
    if (owner_name) {
        output += "\tOwner Name"
    }
    if (owner_contact) {
        output += "\tOwner Contact"
    }
    if (used_by) {
        output += "\tUsed By"
    }
    if (allocated_to) {
        output += "\tAllocated To"
    }
    if (supported_by) {
        output += "\tSupported By"
    }
    if (notes) {
        output += "\tNotes"
    }
    console.log(output);
}

var slot1 = "";
var slot2 = "";
var slot3 = "";
var slot = 0;

var notes_slot1 = "";
var notes_slot2 = "";
var notes_slot3 = "";
var notes_slot = 0;

// Identify Initial Slot Types
for (i = 0; i < document.querySelectorAll('.ardbnz2PLH_MainFormPanelHolder').length; i++) {
    if (document.querySelectorAll('.ardbnz2PLH_MainFormPanelHolder')[i].querySelector('.ardbnItem').querySelector('textarea').value === "Monitor") {
        if (slot1 === "") {
            slot1 = "Monitor"
        } else if (slot2 === "") {
            slot2 = "Monitor"
        } else if (slot3 === "") {
            slot3 = "Monitor"
        }
    } else if (document.querySelectorAll('.ardbnz2PLH_MainFormPanelHolder')[i].querySelector('.ardbnItem').querySelector('textarea').value === "Printer") {
        if (slot1 === "") {
            slot1 = "Printer"
        } else if (slot2 === "") {
            slot2 = "Printer"
        } else if (slot3 === "") {
            slot3 = "Printer"
        }
    } else {
        if (slot1 === "") {
            slot1 = "PC"
        } else if (slot2 === "") {
            slot2 = "PC"
        } else if (slot3 === "") {
            slot3 = "PC"
        }
    }
}

for (const device of devices) {
    // Clear any pre-existing data
    document.querySelector('.ardbnbtn_ClearFields').click();

    // Search by CI_Name first, if DNE, Search by ON / OPS- / Serial Number
    // Enter device number into Search Field
    document.querySelector('.ardbnName').querySelector('textarea').value = device;
    document.querySelector('.ardbnName').querySelector('textarea').dispatchEvent(new Event('input',{
        bubbles: true
    }));
    document.querySelector('.ardbnName').querySelector('textarea').dispatchEvent(new Event('change',{
        bubbles: true
    }));

    // Try ON/OPS-/Serial Number if CI Name isn't found
    if (Array.from(document.querySelector('.ardbnAssetTable').querySelector('.TableInner').querySelector('.BaseTableOuter').querySelector('.BaseTableInner').querySelector('table').querySelector('tbody').querySelectorAll('tr')).slice(1).length === 0) {
        // Clear any pre-existing data
        document.querySelector('.ardbnbtn_ClearFields').click();

        if (device.substring(0, 2).toLowerCase() === "on") {
            // ON Tag Number
            document.querySelector('.ardbnTagNumber').querySelector('textarea').value = device;
            document.querySelector('.ardbnTagNumber').querySelector('textarea').dispatchEvent(new Event('input',{
                bubbles: true
            }));
            document.querySelector('.ardbnTagNumber').querySelector('textarea').dispatchEvent(new Event('change',{
                bubbles: true
            }));
        } else {
            if (device.substring(0, 3).toLowerCase() === "ops") {
                document.querySelector('.ardbnSerialNumber').querySelector('textarea').value = device.substring(4)
            }// OPS Name
            else {
                document.querySelector('.ardbnSerialNumber').querySelector('textarea').value = device
            }
            // Serial Number
            document.querySelector('.ardbnSerialNumber').querySelector('textarea').dispatchEvent(new Event('input',{
                bubbles: true
            }));
            document.querySelector('.ardbnSerialNumber').querySelector('textarea').dispatchEvent(new Event('change',{
                bubbles: true
            }));
        }
    }

    // Search for Devices
    document.querySelector('.ardbnbtn_Search').click();

    // Try CI Name if Tag & Serial Number don't work // DMS & JUS does not work (Hope this fixes)
    if (Array.from(document.querySelector('.ardbnAssetTable').querySelector('.TableInner').querySelector('.BaseTableOuter').querySelector('.BaseTableInner').querySelector('table').querySelector('tbody').querySelectorAll('tr')).slice(1).length === 0) {
        // Clear any pre-existing data
        document.querySelector('.ardbnbtn_ClearFields').click();

        // CI Name
        document.querySelector('.ardbnName').querySelector('textarea').value = device;
        document.querySelector('.ardbnName').querySelector('textarea').dispatchEvent(new Event('input',{
            bubbles: true
        }));
        document.querySelector('.ardbnName').querySelector('textarea').dispatchEvent(new Event('change',{
            bubbles: true
        }));

        // Search for Devices
        document.querySelector('.ardbnbtn_Search').click();
    }

    // Error Message if Device not Found
    if (Array.from(document.querySelector('.ardbnAssetTable').querySelector('.TableInner').querySelector('.BaseTableOuter').querySelector('.BaseTableInner').querySelector('table').querySelector('tbody').querySelectorAll('tr')).slice(1).length === 0) {
        if (excel_format) {
            console.log("\t" + device + " | Device Not Found")
        } else {
            console.log(device + " | Device Not Found")
        }
        continue;
    }

    // Error Message if Non-Unique Identifier
    if (Array.from(document.querySelector('.ardbnAssetTable').querySelector('.TableInner').querySelector('.BaseTableOuter').querySelector('.BaseTableInner').querySelector('table').querySelector('tbody').querySelectorAll('tr')).slice(1).length > 1) {
        if (excel_format) {
            console.log("\t" + device + " | Non-Unique Identifier")
        } else {
            console.log(device + " | Non-Unique Identifier")
        }
        continue;
    }

    //Identify Device Type
    device_type = document.querySelector('.ardbnAssetTable').querySelector('.SelPrimary').querySelector('span').innerHTML;

    // Identify Entry Slot based off of Device Type
    if (device_type === "Monitor") {
        if (slot1 === "Monitor") {
            slot = 1
        } else if (slot2 === "Monitor") {
            slot = 2
        } else if (slot3 === "Monitor") {
            slot = 3
        } else if (slot1 === "") {
            slot1 = "Monitor";
            slot = 1
        } else if (slot2 === "") {
            slot2 = "Monitor";
            slot = 2
        } else {
            slot3 = "Monitor";
            slot = 3
        }
    } else if (device_type === "Printer") {
        if (slot1 === "Printer") {
            slot = 1
        } else if (slot2 === "Printer") {
            slot = 2
        } else if (slot3 === "Printer") {
            slot = 3
        } else if (slot1 === "") {
            slot1 = "Printer";
            slot = 1
        } else if (slot2 === "") {
            slot2 = "Printer";
            slot = 2
        } else {
            slot3 = "Printer";
            slot = 3
        }
    } else {
        if (slot1 === "PC") {
            slot = 1
        } else if (slot2 === "PC") {
            slot = 2
        } else if (slot3 === "PC") {
            slot = 3
        } else if (slot1 === "") {
            slot1 = "PC";
            slot = 1
        } else if (slot2 === "") {
            slot2 = "PC";
            slot = 2
        } else {
            slot3 = "PC";
            slot = 3
        }
    }

    // Select Device
    document.querySelector('.ardbnAssetDetailsButton').click();

    // Wait for Entry to Load
    var timeoutCounter = timeoutduration * 10;
    var item_found = false;
    do {
        try {
            if (device.substring(0, 2).toLowerCase() === "on") {
                item_found = document.querySelectorAll('.ardbnTagNumber')[slot].querySelector('textarea').value.toLowerCase() === device.toLowerCase()
            } else if (device.substring(0, 3).toLowerCase() === "ops") {
                item_found = document.querySelectorAll('.ardbnSerialNumber')[slot].querySelector('textarea').value.toLowerCase() === device.substring(4).toLowerCase()
            } else {
                item_found = document.querySelectorAll('.ardbnSerialNumber')[slot].querySelector('textarea').value.toLowerCase() === device.toLowerCase()
            }
            if (!item_found) {
                item_found = document.querySelectorAll('.ardbnName')[slot].querySelector('textarea').value.toLowerCase() === device.toLowerCase()
            }
        } catch (e) {
            item_found = false
        }
        timeoutCounter -= 1;
        if (!item_found) {
            await delay(100)
        }
    } while (!item_found && timeoutCounter > 0)// Timeout Error Message
    if (timeoutCounter <= 0) {
        if (excel_format) {
            console.log("\t" + device + " | Timeout Error" + " | Perceived Serial Number: " + document.querySelectorAll('.ardbnSerialNumber')[slot].querySelector('textarea').value);
            console.log(table_row);
        } else {
            console.log(device + " | Timeout Error")
        }

        // Go back to CI Advanced Search
        document.querySelector('.ardbnz3Btn_BCItem3').querySelectorAll('span')[1].querySelector('a').click();

        // Wait for entry to unload
        var i = 0;
        do {
            if (i % 15 == 0) {
                document.querySelector('.ardbnz3Btn_BCItem5').querySelectorAll('span')[1].querySelector('a').click()
            }// Unsellect "CI Advanced Search" (Sometimes "CI Advanced Search" gets stuck) // Every 1.5 sec    
            else if (i % 5 == 0) {
                document.querySelector('.ardbnz3Btn_BCItem3').querySelectorAll('span')[1].querySelector('a').click()
            }
            // Try "Go back to CI Advanced Search" again (Sometimes initial attempt fails) // Every 0.5 sec
            await delay(100);
            item_found = document.querySelector('.ardbnz3Btn_BCItem4').checkVisibility();
            i += 1;
        } while (item_found)continue;
    }

    // Navigate to General Tab
    document.querySelectorAll('.TabsViewPort')[slot].querySelector('div').querySelector('dl').querySelector('dd').querySelectorAll('span')[1].querySelector('a').click();

    if (!skip_disposed_or_down || !(document.querySelector('.ardbnAssetLifecycleStatus').querySelector('div').querySelector('input').value.toLowerCase() === "down" || document.querySelector('.ardbnAssetLifecycleStatus').querySelector('div').querySelector('input').value.toLowerCase() === "disposed")) {
        // Output Data
        if (excel_format) {
            output = "\t" + device;
            if (ci_name) {
                output += "\t" + document.querySelectorAll('.ardbnName')[slot].querySelector('textarea').value
            }
            if (description) {
                output += "\t" + document.querySelectorAll('.ardbnShortDescription')[slot - 1].querySelector('textarea').value.replaceAll('\n', ' ')
            }
            if (ci_id) {
                output += "\t" + document.querySelectorAll('.arfid210000000')[slot].querySelector('textarea').value
            }
            if (tag_number) {
                output += "\t" + document.querySelectorAll('.ardbnTagNumber')[slot].querySelector('textarea').value
            }
            if (serial_number) {
                output += "\t" + document.querySelectorAll('.ardbnSerialNumber')[slot].querySelector('textarea').value
            }
            if (part_number) {
                output += "\t" + document.querySelectorAll('.ardbnPartNumber')[slot - 1].querySelector('textarea').value
            }
            if (supported) {
                output += "\t" + document.querySelectorAll('.ardbnSupported')[slot - 1].querySelector('input').value
            }
            if (company) {
                output += "\t" + document.querySelectorAll('.ardbnCompany')[slot].querySelector('textarea').value
            }
            if (ci_status) {
                output += "\t" + document.querySelectorAll('.ardbnAssetLifecycleStatus')[slot - 1].querySelector('div').querySelectorAll('input')[0].value
            }
            if (status_reason) {
                output += "\t" + document.querySelectorAll('.ardbnz1DStatusReason')[slot - 1].querySelector('textarea').value
            }
            if (tier1) {
                output += "\t" + document.querySelectorAll('.ardbnCategory')[slot - 1].querySelector('textarea').value
            }
            if (tier2) {
                output += "\t" + document.querySelectorAll('.ardbnType')[slot - 1].querySelector('textarea').value
            }
            if (tier3) {
                output += "\t" + document.querySelectorAll('.ardbnItem')[slot - 1].querySelector('textarea').value
            }
            if (product_name) {
                if (device_type === "PC") {
                    output += "\t" + document.querySelector('.ardbnModelNumber').querySelector('textarea').value
                } else {
                    output += "\t" + document.querySelector('.ardbnModel').querySelector('textarea').value
                }
            }
            if (model_version) {
                output += "\t" + document.querySelectorAll('.ardbnVersionNumber')[slot - 1].querySelector('textarea').value
            }
            if (manufacturer) {
                output += "\t" + document.querySelectorAll('.arfid240001003')[slot].querySelector('textarea').value
            }
            if (supplier_name) {
                output += "\t" + document.querySelectorAll('.arfid240001008')[slot].querySelector('textarea').value
            }
            if (region) {
                output += "\t" + document.querySelectorAll('.ardbnRegion')[slot + 1].querySelector('textarea').value
            }
            if (site_group) {
                output += "\t" + document.querySelectorAll('.ardbnSite')[slot].querySelector('textarea').value
            }
            if (site) {
                output += "\t" + document.querySelectorAll('.ardbnBuilding')[slot - 1].querySelector('textarea').value
            }
            if (floor) {
                output += "\t" + document.querySelectorAll('.ardbnFloor')[slot + 1].querySelector('textarea').value
            }
            if (room) {
                output += "\t" + document.querySelectorAll('.ardbnRoom')[slot + 1].querySelector('textarea').value
            }
            if (received_date) {
                output += "\t" + document.querySelectorAll('.ardbnReceivedDate')[slot - 1].querySelector('input').value
            }
            if (installation_date) {
                output += "\t" + document.querySelectorAll('.ardbnInstallationDate')[slot - 1].querySelector('input').value
            }
            if (available_date) {
                output += "\t" + document.querySelectorAll('.ardbnAvailableDate')[slot - 1].querySelector('input').value
            }
            if (return_date) {
                output += "\t" + document.querySelectorAll('.ardbnReturnDate')[slot - 1].querySelector('input').value
            }
            if (disposal_date) {
                output += "\t" + document.querySelectorAll('.ardbnDisposalDate')[slot - 1].querySelector('input').value
            }
            if (last_scan_date) {
                if (device_type === "PC") {
                    output += "\t" + document.querySelector('.ardbnLastScanDate').querySelector('input').value
                } else {
                    output += "\t"
                }
            }
            if (warranty_expiry_date) {
                output += "\t" + document.querySelectorAll('.ardbnMGS_WarrantyExpiryDate')[slot - 1].querySelector('input').value
            }
            if (RO_end_date) {
                output += "\t" + document.querySelectorAll('.ardbnMGS_ROEndDate')[slot - 1].querySelector('input').value
            }
            if (owner_name && device_type === "PC") {
                if (device_type === "PC") {
                    output += "\t" + document.querySelector('.ardbnOwner_name').querySelector('textarea').value
                } else {
                    output += "\t"
                }
            }
            if (owner_contact && device_type === "PC") {
                if (device_type === "PC") {
                    output += "\t" + document.querySelector('.ardbnOwner_contact').querySelector('textarea').value
                } else {
                    output += "\t"
                }
            }
            if (used_by || allocated_to || supported_by) {
                document.querySelectorAll('.ardbnPageHolder')[slot - 1].querySelector('.TabsViewPort').querySelectorAll('dd')[4].querySelector('a').click()
            }
            // Navigate to People Tab
            if (used_by) {
                var i = 0;
                var item_idx = -1;
                Array.from(document.querySelectorAll('.ardbnPeopleTable')[slot].querySelector('.TableInner').querySelector('.BaseTableOuter').querySelector('.BaseTableInner').querySelector('table').querySelector('tbody').querySelectorAll('tr')).slice(1).forEach(child => {
                    if (Array.from(document.querySelectorAll('.ardbnPeopleTable')[slot].querySelector('.TableInner').querySelector('.BaseTableOuter').querySelector('.BaseTableInner').querySelector('table').querySelector('tbody').querySelectorAll('tr'))[i + 1].querySelectorAll('td')[1].querySelector('nobr').querySelector('span').outerText === "Used by") {
                        item_idx = i++
                    } else {
                        i += 1
                    }
                }
                );
                if (item_idx == -1) {
                    output += "\t"
                } else {
                    output += "\t" + document.querySelectorAll('.ardbnPeopleTable')[slot].querySelector('.TableInner').querySelector('.BaseTableOuter').querySelector('.BaseTableInner').querySelector('table').querySelector('tbody').querySelectorAll('tr')[item_idx + 1].querySelector('td').querySelector('nobr').querySelector('span').outerText
                }
            }
            if (allocated_to) {
                var i = 0;
                var item_idx = -1;
                Array.from(document.querySelectorAll('.ardbnPeopleTable')[slot].querySelector('.TableInner').querySelector('.BaseTableOuter').querySelector('.BaseTableInner').querySelector('table').querySelector('tbody').querySelectorAll('tr')).slice(1).forEach(child => {
                    if (Array.from(document.querySelectorAll('.ardbnPeopleTable')[slot].querySelector('.TableInner').querySelector('.BaseTableOuter').querySelector('.BaseTableInner').querySelector('table').querySelector('tbody').querySelectorAll('tr'))[i + 1].querySelectorAll('td')[1].querySelector('nobr').querySelector('span').outerText === "Allocated To") {
                        item_idx = i++
                    } else {
                        i += 1
                    }
                }
                );
                if (item_idx == -1) {
                    output += "\t"
                } else {
                    output += "\t" + document.querySelectorAll('.ardbnPeopleTable')[slot].querySelector('.TableInner').querySelector('.BaseTableOuter').querySelector('.BaseTableInner').querySelector('table').querySelector('tbody').querySelectorAll('tr')[item_idx + 1].querySelector('td').querySelector('nobr').querySelector('span').outerText
                }
            }
            if (supported_by) {
                output += "\t";
                Array.from(Array.from(document.querySelectorAll('.ardbnPeoplePage')).filter(node => {
                    return node.nodeName === "FIELDSET"
                }
                )[slot - 1].querySelector('.ardbnPeopleTable').querySelector('.TableInner').querySelector('.BaseTableOuter').querySelector('.BaseTableInner').querySelector('table').querySelector('tbody').querySelectorAll('tr')).slice(1).forEach(child => {
                    if (child.querySelectorAll('td')[1].querySelectorAll('span')[0].outerText === "Supported by") {
                        output += child.querySelectorAll('td')[0].querySelectorAll('span')[0].outerText + ", "
                    }
                }
                );
                output = output.slice(0, output.length - 2)
            }
            if (notes) {
                document.querySelectorAll('.TabsViewPort')[slot].querySelector('div').querySelector('dl').querySelector('dd').querySelectorAll('span')[1].querySelector('a').click();
                document.querySelectorAll('.ardbnNotesLog')[slot - 1].querySelector('a').click();
                if (device_type === "Monitor") {
                    if (notes_slot1 === "Monitor") {
                        notes_slot = 1
                    } else if (notes_slot2 === "Monitor") {
                        notes_slot = 2
                    } else if (notes_slot3 === "Monitor") {
                        notes_slot = 3
                    } else if (notes_slot1 === "") {
                        notes_slot1 = "Monitor";
                        notes_slot = 1
                    } else if (notes_slot2 === "") {
                        notes_slot2 = "Monitor";
                        notes_slot = 2
                    } else {
                        notes_slot3 = "Monitor";
                        notes_slot = 3
                    }
                } else if (device_type === "Printer") {
                    if (notes_slot1 === "Printer") {
                        notes_slot = 1
                    } else if (notes_slot2 === "Printer") {
                        notes_slot = 2
                    } else if (notes_slot3 === "Printer") {
                        notes_slot = 3
                    } else if (notes_slot1 === "") {
                        notes_slot1 = "Printer";
                        notes_slot = 1
                    } else if (notes_slot2 === "") {
                        notes_slot2 = "Printer";
                        notes_slot = 2
                    } else {
                        notes_slot3 = "Printer";
                        notes_slot = 3
                    }
                } else {
                    if (notes_slot1 === "PC") {
                        notes_slot = 1
                    } else if (notes_slot2 === "PC") {
                        notes_slot = 2
                    } else if (notes_slot3 === "PC") {
                        notes_slot = 3
                    } else if (notes_slot1 === "") {
                        notes_slot1 = "PC";
                        notes_slot = 1
                    } else if (notes_slot2 === "") {
                        notes_slot2 = "PC";
                        notes_slot = 2
                    } else {
                        notes_slot3 = "PC";
                        notes_slot = 3
                    }
                }
                output += "\t" + document.querySelectorAll('.ResizablePopup')[notes_slot - 1].querySelector('.DIVPopupBody').querySelectorAll('tr')[1].querySelector('textarea').value.replaceAll('\n', ' ');
            }
            console.log(output);
        } else {
            console.log(device);
            if (ci_name) {
                console.log("\tCI Name: " + document.querySelectorAll('.ardbnName')[slot].querySelector('textarea').value)
            }
            if (description) {
                console.log("\tCI Description: " + document.querySelectorAll('.ardbnShortDescription')[slot - 1].querySelector('textarea').value.replaceAll('\n', ' '))
            }
            if (tag_number || serial_number || ci_status || status_reason) {
                console.log("\tCI Information:");
                if (ci_id) {
                    console.log("\t\tCI ID: " + document.querySelectorAll('.arfid210000000')[slot].querySelectorAll('textarea')[0].value)
                }
                if (tag_number) {
                    console.log("\t\tTag Number: " + document.querySelectorAll('.ardbnTagNumber')[slot].querySelector('textarea').value)
                }
                if (serial_number) {
                    console.log("\t\tSerial Number: " + document.querySelectorAll('.ardbnSerialNumber')[slot].querySelector('textarea').value)
                }
                if (part_number) {
                    console.log("\t\tPart Number: " + document.querySelectorAll('.ardbnPartNumber')[slot - 1].querySelector('textarea').value)
                }
                if (supported) {
                    console.log("\t\tSupported: " + document.querySelectorAll('.ardbnSupported')[slot - 1].querySelector('input').value)
                }
                if (company) {
                    console.log("\t\tCompany: " + document.querySelectorAll('.ardbnCompany')[slot].querySelector('textarea').value)
                }
                if (ci_status) {
                    console.log("\t\tStatus: " + document.querySelectorAll('.ardbnAssetLifecycleStatus')[slot - 1].querySelector('div').querySelector('input').value)
                }
                if (status_reason) {
                    console.log("\t\tStatus Reason: " + document.querySelectorAll('.ardbnz1DStatusReason')[slot - 1].querySelector('textarea').value)
                }
            }
            if (tier1 || tier2 || tier3 || product_name || model_version || manufacturer || supplier_name) {
                console.log("\tProduct Categorization");
                if (tier1) {
                    console.log("\t\tTier 1: " + document.querySelectorAll('.ardbnCategory')[slot - 1].querySelector('textarea').value)
                }
                if (tier2) {
                    console.log("\t\tTier 2: " + document.querySelectorAll('.ardbnType')[slot - 1].querySelector('textarea').value)
                }
                if (tier3) {
                    console.log("\t\tTier 3: " + document.querySelectorAll('.ardbnItem')[slot - 1].querySelector('textarea').value)
                }
                if (product_name) {
                    if (device_type === "PC") {
                        console.log("\t\tProduct Name: " + document.querySelector('.ardbnModelNumber').querySelector('textarea').value)
                    } else {
                        console.log("\t\tProduct Name: " + document.querySelector('.ardbnModel').querySelector('textarea').value)
                    }
                }
                if (model_version) {
                    console.log("\t\tModel/Version: " + document.querySelectorAll('.ardbnVersionNumber')[slot - 1].querySelector('textarea').value)
                }
                if (manufacturer) {
                    console.log("\t\tManufacturer: " + document.querySelectorAll('.arfid240001003')[slot].querySelector('textarea').value)
                }
                if (supplier_name) {
                    console.log("\t\tSupplier Name: " + document.querySelectorAll('.arfid240001008')[slot].querySelector('textarea').value)
                }
            }
            if (region || site_group || site || floor || room) {
                console.log("\tLocation:");
                if (region) {
                    console.log("\t\tRegion: " + document.querySelectorAll('.ardbnRegion')[slot + 1].querySelector('textarea').value)
                }
                if (site_group) {
                    console.log("\t\tSite Group: " + document.querySelectorAll('.ardbnSite')[slot].querySelector('textarea').value)
                }
                if (site) {
                    console.log("\t\tSite+: " + document.querySelectorAll('.ardbnBuilding')[slot - 1].querySelector('textarea').value)
                }
                if (floor) {
                    console.log("\t\tFloor: " + document.querySelectorAll('.ardbnFloor')[slot + 1].querySelector('textarea').value)
                }
                if (room) {
                    console.log("\t\tRoom: " + document.querySelectorAll('.ardbnRoom')[slot + 1].querySelector('textarea').value)
                }
            }
            if (received_date || installation_date || available_date || return_date || disposal_date || last_scan_date || warranty_expiry_date || RO_end_date) {
                console.log("\tLifecycle:");
                if (received_date) {
                    console.log("\t\tReceived Date+: " + document.querySelectorAll('.ardbnReceivedDate')[slot - 1].querySelector('input').value)
                }
                if (installation_date) {
                    console.log("\t\tInstallation Date+: " + document.querySelectorAll('.ardbnInstallationDate')[slot - 1].querySelector('input').value)
                }
                if (available_date) {
                    console.log("\t\tAvailable Date+: " + document.querySelectorAll('.ardbnAvailableDate')[slot - 1].querySelector('input').value)
                }
                if (return_date) {
                    console.log("\t\tReturn Date+: " + document.querySelectorAll('.ardbnReturnDate')[slot - 1].querySelector('input').value)
                }
                if (disposal_date) {
                    console.log("\t\tDisposal Date+: " + document.querySelectorAll('.ardbnDisposalDate')[slot - 1].querySelector('input').value)
                }
                if (last_scan_date && device_type == "PC") {
                    console.log("\t\tLast Scan Date: " + document.querySelector('.ardbnLastScanDate').querySelector('input').value)
                }
                if (warranty_expiry_date) {
                    console.log("\t\tWarranty Expiry Date: " + document.querySelectorAll('.ardbnMGS_WarrantyExpiryDate')[slot - 1].querySelector('input').value)
                }
                if (RO_end_date) {
                    console.log("\t\tRO End Date: " + document.querySelectorAll('.ardbnMGS_ROEndDate')[slot - 1].querySelector('input').value)
                }
            }
            if (owner_name || owner_contact) {
                console.log("\tOwner Information:");
                if (owner_name && device_type == "PC") {
                    console.log("\t\tOwner Name: " + document.querySelector('.ardbnOwner_name').querySelector('textarea').value)
                }
                if (owner_contact && device_type == "PC") {
                    console.log("\t\tOwner Contact: " + document.querySelector('.ardbnOwner_contact').querySelector('textarea').value)
                }
            }
            if (used_by || allocated_to || supported_by) {
                document.querySelectorAll('.ardbnPageHolder')[slot - 1].querySelector('.TabsViewPort').querySelectorAll('dd')[4].querySelector('a').click();
                // Navigate to People Tab
                console.log("\tPeople:");
                if (used_by) {
                    var i = 0;
                    var item_idx = -1;
                    Array.from(document.querySelectorAll('.ardbnPeopleTable')[slot].querySelector('.TableInner').querySelector('.BaseTableOuter').querySelector('.BaseTableInner').querySelector('table').querySelector('tbody').querySelectorAll('tr')).slice(1).forEach(child => {
                        if (Array.from(document.querySelectorAll('.ardbnPeopleTable')[slot].querySelector('.TableInner').querySelector('.BaseTableOuter').querySelector('.BaseTableInner').querySelectorAll('table')[0].querySelector('tbody').querySelectorAll('tr'))[i + 1].querySelectorAll('td')[1].querySelector('nobr').querySelector('span').outerText === "Used by") {
                            item_idx = i++
                        } else {
                            i += 1
                        }
                    }
                    );
                    if (item_idx == -1) {
                        console.log("\t\tUsed By: ")
                    } else {
                        console.log("\t\tUsed By: " + document.querySelectorAll('.ardbnPeopleTable')[slot].querySelector('.TableInner').querySelector('.BaseTableOuter').querySelector('.BaseTableInner').querySelector('table').querySelector('tbody').querySelectorAll('tr')[item_idx + 1].querySelector('td').querySelector('nobr').querySelectorAll('span')[0].outerText)
                    }
                }
                if (allocated_to) {
                    var i = 0;
                    var item_idx = -1;
                    Array.from(document.querySelectorAll('.ardbnPeopleTable')[slot].querySelector('.TableInner').querySelector('.BaseTableOuter').querySelector('.BaseTableInner').querySelector('table').querySelector('tbody').querySelectorAll('tr')).slice(1).forEach(child => {
                        if (Array.from(document.querySelectorAll('.ardbnPeopleTable')[slot].querySelector('.TableInner').querySelector('.BaseTableOuter').querySelector('.BaseTableInner').querySelector('table').querySelector('tbody').querySelectorAll('tr'))[i + 1].querySelectorAll('td')[1].querySelector('nobr').querySelector('span').outerText === "Allocated To") {
                            item_idx = i++
                        } else {
                            i += 1
                        }
                    }
                    );
                    if (item_idx == -1) {
                        console.log("\t\tAllocated To: ")
                    } else {
                        console.log("\t\tAllocated To: " + document.querySelectorAll('.ardbnPeopleTable')[slot].querySelector('.TableInner').querySelector('.BaseTableOuter').querySelector('.BaseTableInner').querySelector('table').querySelector('tbody').querySelectorAll('tr')[item_idx + 1].querySelector('td').querySelector('nobr').querySelector('span').outerText)
                    }
                }
                if (supported_by) {
                    var tempOutput = "";
                    Array.from(Array.from(document.querySelectorAll('.ardbnPeoplePage')).filter(node => {
                        return node.nodeName === "FIELDSET"
                    }
                    )[slot - 1].querySelector('.ardbnPeopleTable').querySelector('.TableInner').querySelector('.BaseTableOuter').querySelector('.BaseTableInner').querySelector('table').querySelector('tbody').querySelectorAll('tr')).slice(1).forEach(child => {
                        if (child.querySelectorAll('td')[1].querySelector('span').outerText === "Supported by") {
                            tempOutput += child.querySelector('td').querySelector('span').outerText + ", "
                        }
                    }
                    );
                    console.log("\t\tSupported By: " + tempOutput.slice(0, tempOutput.length - 2));
                }
            }
            if (notes) {
                document.querySelectorAll('.TabsViewPort')[slot].querySelector('div').querySelector('dl').querySelector('dd').querySelectorAll('span')[1].querySelector('a').click();
                document.querySelectorAll('.ardbnNotesLog')[slot - 1].querySelector('a').click();
                if (device_type === "Monitor") {
                    if (notes_slot1 === "Monitor") {
                        notes_slot = 1
                    } else if (notes_slot2 === "Monitor") {
                        notes_slot = 2
                    } else if (notes_slot3 === "Monitor") {
                        notes_slot = 3
                    } else if (notes_slot1 === "") {
                        notes_slot1 = "Monitor";
                        notes_slot = 1
                    } else if (notes_slot2 === "") {
                        notes_slot2 = "Monitor";
                        notes_slot = 2
                    } else {
                        notes_slot3 = "Monitor";
                        notes_slot = 3
                    }
                } else if (device_type === "Printer") {
                    if (notes_slot1 === "Printer") {
                        notes_slot = 1
                    } else if (notes_slot2 === "Printer") {
                        notes_slot = 2
                    } else if (notes_slot3 === "Printer") {
                        notes_slot = 3
                    } else if (notes_slot1 === "") {
                        notes_slot1 = "Printer";
                        notes_slot = 1
                    } else if (notes_slot2 === "") {
                        notes_slot2 = "Printer";
                        notes_slot = 2
                    } else {
                        notes_slot3 = "Printer";
                        notes_slot = 3
                    }
                } else {
                    if (notes_slot1 === "PC") {
                        notes_slot = 1
                    } else if (notes_slot2 === "PC") {
                        notes_slot = 2
                    } else if (notes_slot3 === "PC") {
                        notes_slot = 3
                    } else if (notes_slot1 === "") {
                        notes_slot1 = "PC";
                        notes_slot = 1
                    } else if (notes_slot2 === "") {
                        notes_slot2 = "PC";
                        notes_slot = 2
                    } else {
                        notes_slot3 = "PC";
                        notes_slot = 3
                    }
                }
                output += "\t" + document.querySelectorAll('.ResizablePopup')[notes_slot - 1].querySelector('.DIVPopupBody').querySelectorAll('tr')[1].querySelector('textarea').value.replaceAll('\n', ' ');
            }
        }
    }

    // Go back to CI Advanced Search
    document.querySelector('.ardbnz3Btn_BCItem3').querySelectorAll('span')[1].querySelector('a').click();
    document.querySelector('.ardbnbtn_ClearFields').click();

    // Wait for Entry to Unload
    var i = 0;
    do {
        if (i % 15 == 0) {
            document.querySelector('.ardbnz3Btn_BCItem5').querySelectorAll('span')[1].querySelector('a').click()
        }// Unsellect "CI Advanced Search" (Sometimes "CI Advanced Search" gets stuck) // Every 1.5 sec
        else if (i % 5 == 0) {
            document.querySelector('.ardbnz3Btn_BCItem3').querySelectorAll('span')[1].querySelector('a').click()
        }
        // Try "Go back to CI Advanced Search" again (Sometimes initial attempt fails) // Every 0.5 sec
        await delay(100);
        item_found = document.querySelector('.ardbnz3Btn_BCItem4').checkVisibility();
        i += 1;
    } while (item_found)
}

// Clear all notes Popups
if (document.querySelectorAll('.DIVPopupTitleBar').length != 0) {
    document.querySelectorAll('.DIVPopupTitleBar').forEach( (node) => { node.querySelector('button').click() })
}

// document.querySelector('.ardbnbtn_ClearFields').click();
console.log("\nScript Completed");
