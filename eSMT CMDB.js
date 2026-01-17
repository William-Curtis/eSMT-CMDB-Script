// List of Computers (OPS- / ON / Serial Number)
var devices = new Array("", "", "")
// Settings
var excel_format = true;
var skip_disposed_or_down = false;
// CI Name / Description
var ci_name = true;
var description = false;
//  CI Information
var ci_id = true;
var tag_number = true;
var serial_number = true;
var part_number = false;
var supported = false;
var company = false;
var ci_status = false;
var status_reason = false;
// Product Categorization
var tier1 = false;
var tier2 = false;
var tier3 = true;
var product_name = false;
var model_version = false;
var manufacturer = false;
var supplier_name = false;
// Location
var region = false;
var site_group = false;
var site = true;
var floor = true;
var room = true;
// Lifecycle
var received_date = false;
var installation_date = false;
var available_date = false;
var return_date = false;
var disposal_date = false;
var last_scan_date = false;
var warranty_expiry_date = false;
var RO_end_date = false;
// Owner Information
var owner_name = false;
var owner_contact = false;
// People
var allocated_to = false;
var used_by = true;
var supported_by = false;
// Notes
var notes = false;

/*
                        Script Starts Here!
    Do not edit anything below unless you know what you are doing.
*/

function delay(time) {
    return new Promise(resolve => setTimeout(resolve, time));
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

// Clear any pre-existing data
document.querySelectorAll('.ardbnbtn_ClearFields')[0].click();

for (const device of devices) {
    // Enter device number into Search Field
    if (device.substring(0, 2).toLowerCase() === "on") { // ON Tag Number
        document.querySelectorAll('.ardbnTagNumber')[0].querySelectorAll('textarea')[0].value = device;
        document.querySelectorAll('.ardbnTagNumber')[0].querySelectorAll('textarea')[0].dispatchEvent(new Event('input', { bubbles: true }));
        document.querySelectorAll('.ardbnTagNumber')[0].querySelectorAll('textarea')[0].dispatchEvent(new Event('change', { bubbles: true }));
    } else {
        if (device.substring(0, 3).toLowerCase() === "ops") { // OPS Name
            document.querySelectorAll('.ardbnSerialNumber')[0].querySelectorAll('textarea')[0].value = device.substring(4);
        } else { // Serial Number
            document.querySelectorAll('.ardbnSerialNumber')[0].querySelectorAll('textarea')[0].value = device;
        }
        document.querySelectorAll('.ardbnSerialNumber')[0].querySelectorAll('textarea')[0].dispatchEvent(new Event('input', { bubbles: true }));
        document.querySelectorAll('.ardbnSerialNumber')[0].querySelectorAll('textarea')[0].dispatchEvent(new Event('change', { bubbles: true }));
    }

    // Search for Device
    document.querySelectorAll('.ardbnbtn_Search').forEach(element => {
        element.click();
    });

    // Error Message if Device not Found
    if (Array.from(document.querySelectorAll('.ardbnAssetTable')[0].querySelectorAll('.TableInner')[0].querySelectorAll('.BaseTableOuter')[0].querySelectorAll('.BaseTableInner')[0].querySelectorAll('table')[0].querySelectorAll('tbody')[0].querySelectorAll('tr')).slice(1).length === 0) {
        if (excel_format) {
            console.log("\t" + device + " | Device Not Found");
        } else {
            console.log(device + " | Device Not Found");
        }
        continue;
    }

    // Error Message if Non-Unique Identifier
    if (Array.from(document.querySelectorAll('.ardbnAssetTable')[0].querySelectorAll('.TableInner')[0].querySelectorAll('.BaseTableOuter')[0].querySelectorAll('.BaseTableInner')[0].querySelectorAll('table')[0].querySelectorAll('tbody')[0].querySelectorAll('tr')).slice(1).length > 1) {
        if (excel_format) {
            console.log("\t" + device + " | Non-Unique Identifier");
        } else {
            console.log(device + " | Non-Unique Identifier");
        }
        continue;
    }

    // Select Device
    document.querySelectorAll('.ardbnAssetDetailsButton').forEach(element => {
        element.click();
    });

    // Wait for entry to load
    var item_found = false;
    do {
        await delay(100);
        try {
            if (device.substring(0, 2).toLowerCase() === "on") {
                item_found = document.querySelectorAll('.ardbnTagNumber')[1].querySelectorAll('textarea')[0].value.toLowerCase() === device.toLowerCase()
            } else {
                if (device.substring(0, 3).toLowerCase() === "ops") {
                    item_found = document.querySelectorAll('.ardbnSerialNumber')[1].querySelectorAll('textarea')[0].value.toLowerCase() === device.substring(4).toLowerCase()
                } else {
                    item_found = document.querySelectorAll('.ardbnSerialNumber')[1].querySelectorAll('textarea')[0].value.toLowerCase() === device.toLowerCase()
                }
            }
        } catch (e) {
            item_found = false
        }
    } while (!item_found)

    // Navigate to General Tab
    document.querySelectorAll('.TabsViewPort')[1].querySelectorAll('div')[0].querySelectorAll('dl')[0].querySelectorAll('dd')[0].querySelectorAll('span')[1].querySelectorAll('a')[0].click();
    
    if (!skip_disposed_or_down || !(document.querySelectorAll('.ardbnAssetLifecycleStatus')[0].querySelectorAll('div')[0].querySelectorAll('input')[0].value.toLowerCase() === "down" || document.querySelectorAll('.ardbnAssetLifecycleStatus')[0].querySelectorAll('div')[0].querySelectorAll('input')[0].value.toLowerCase() === "disposed")) {
        // Output Data
        if (excel_format) {
            output = "\t" + device;
            if (ci_name) {
                output += "\t" + document.querySelectorAll('.ardbnName')[1].querySelectorAll('textarea')[0].value
            }
            if (description) {
                output += "\t" + document.querySelectorAll('.ardbnShortDescription')[0].querySelectorAll('textarea')[0].value
            }
            if (ci_id) {
                output += "\t" + document.querySelectorAll('.arfid210000000')[1].querySelectorAll('textarea')[0].value
            }
            if (tag_number) {
                output += "\t" + document.querySelectorAll('.ardbnTagNumber')[1].querySelectorAll('textarea')[0].value
            }
            if (serial_number) {
                output += "\t" + document.querySelectorAll('.ardbnSerialNumber')[1].querySelectorAll('textarea')[0].value
            }
            if (part_number) {
                output += "\t" + document.querySelectorAll('.ardbnPartNumber')[0].querySelectorAll('textarea')[0].value
            }
            if (supported) {
                output += "\t" + document.querySelectorAll('.ardbnSupported')[0].querySelectorAll('input')[0].value
            }
            if (company) {
                output += "\t" + document.querySelectorAll('.ardbnCompany')[1].querySelectorAll('textarea')[0].value
            }
            if (ci_status) {
                output += "\t" + document.querySelectorAll('.ardbnAssetLifecycleStatus')[0].querySelectorAll('div')[0].querySelectorAll('input')[0].value
            }
            if (status_reason) {
                output += "\t" + document.querySelectorAll('.ardbnz1DStatusReason')[0].querySelectorAll('textarea')[0].value
            }
            if (tier1) {
                output += "\t" + document.querySelectorAll('.ardbnCategory')[0].querySelectorAll('textarea')[0].value
            }
            if (tier2) {
                output += "\t" + document.querySelectorAll('.ardbnType')[0].querySelectorAll('textarea')[0].value
            }
            if (tier3) {
                output += "\t" + document.querySelectorAll('.ardbnItem')[0].querySelectorAll('textarea')[0].value
            }
            if (product_name) {
                output += "\t" + document.querySelectorAll('.ardbnModelNumber')[0].querySelectorAll('textarea')[0].value
            }
            if (model_version) {
                output += "\t" + document.querySelectorAll('.ardbnVersionNumber')[0].querySelectorAll('textarea')[0].value
            }
            if (manufacturer) {
                output += "\t" + document.querySelectorAll('.arfid240001003')[1].querySelectorAll('textarea')[0].value
            }
            if (supplier_name) {
                output += "\t" + document.querySelectorAll('.arfid240001008')[1].querySelectorAll('textarea')[0].value
            }
            if (region) {
                output += "\t" + document.querySelectorAll('.ardbnRegion')[2].querySelectorAll('textarea')[0].value
            }
            if (site_group) {
                output += "\t" + document.querySelectorAll('.ardbnSite')[1].querySelectorAll('textarea')[0].value
            }
            if (site) {
                output += "\t" + document.querySelectorAll('.ardbnBuilding')[0].querySelectorAll('textarea')[0].value
            }
            if (floor) {
                output += "\t" + document.querySelectorAll('.ardbnFloor')[2].querySelectorAll('textarea')[0].value
            }
            if (room) {
                output += "\t" + document.querySelectorAll('.ardbnRoom')[2].querySelectorAll('textarea')[0].value
            }
            if (received_date) {
                output += "\t" + document.querySelectorAll('.ardbnReceivedDate')[0].querySelectorAll('input')[0].value
            }
            if (installation_date) {
                output += "\t" + document.querySelectorAll('.ardbnInstallationDate')[0].querySelectorAll('input')[0].value
            }
            if (available_date) {
                output += "\t" + document.querySelectorAll('.ardbnAvailableDate')[0].querySelectorAll('input')[0].value
            }
            if (return_date) {
                output += "\t" + document.querySelectorAll('.ardbnReturnDate')[0].querySelectorAll('input')[0].value
            }
            if (disposal_date) {
                output += "\t" + document.querySelectorAll('.ardbnDisposalDate')[0].querySelectorAll('input')[0].value
            }
            if (last_scan_date) {
                output += "\t" + document.querySelectorAll('.ardbnLastScanDate')[0].querySelectorAll('input')[0].value
            }
            if (warranty_expiry_date) {
                output += "\t" + document.querySelectorAll('.ardbnMGS_WarrantyExpiryDate')[0].querySelectorAll('input')[0].value
            }
            if (RO_end_date) {
                output += "\t" + document.querySelectorAll('.ardbnMGS_ROEndDate')[0].querySelectorAll('input')[0].value
            }
            if (owner_name) {
                output += "\t" + document.querySelectorAll('.ardbnOwner_name')[0].querySelectorAll('textarea')[0].value
            }
            if (owner_contact) {
                output += "\t" + document.querySelectorAll('.ardbnOwner_contact')[0].querySelectorAll('textarea')[0].value
            }
            if (used_by || allocated_to || supported_by) { // Navigate to People Tab
                document.querySelectorAll('.ardbnPageHolder')[0].querySelectorAll('.TabsViewPort')[0].querySelectorAll('dd')[4].querySelectorAll('a')[0].click(); // Navigate to People Tab
            }
            if (used_by) {
                var i = 0;
                var item_idx = -1;
                Array.from(document.querySelectorAll('.ardbnPeopleTable')[1].querySelectorAll('.TableInner')[0].querySelectorAll('.BaseTableOuter')[0].querySelectorAll('.BaseTableInner')[0].querySelectorAll('table')[0].querySelectorAll('tbody')[0].querySelectorAll('tr')).slice(1).forEach(child => {
                    if (Array.from(document.querySelectorAll('.ardbnPeopleTable')[1].querySelectorAll('.TableInner')[0].querySelectorAll('.BaseTableOuter')[0].querySelectorAll('.BaseTableInner')[0].querySelectorAll('table')[0].querySelectorAll('tbody')[0].querySelectorAll('tr'))[i + 1].querySelectorAll('td')[1].querySelectorAll('nobr')[0].querySelectorAll('span')[0].outerText === "Used by") {
                        item_idx = i++
                    } else {
                        i += 1
                    }
                });
                if (item_idx == -1) {
                    output += "\t"
                }
                else {
                    output += "\t" + document.querySelectorAll('.ardbnPeopleTable')[1].querySelectorAll('.TableInner')[0].querySelectorAll('.BaseTableOuter')[0].querySelectorAll('.BaseTableInner')[0].querySelectorAll('table')[0].querySelectorAll('tbody')[0].querySelectorAll('tr')[item_idx + 1].querySelectorAll('td')[0].querySelectorAll('nobr')[0].querySelectorAll('span')[0].outerText    
                }
            }
            if (allocated_to) {
                var i = 0;
                var item_idx = -1;
                Array.from(document.querySelectorAll('.ardbnPeopleTable')[1].querySelectorAll('.TableInner')[0].querySelectorAll('.BaseTableOuter')[0].querySelectorAll('.BaseTableInner')[0].querySelectorAll('table')[0].querySelectorAll('tbody')[0].querySelectorAll('tr')).slice(1).forEach(child => {
                    if (Array.from(document.querySelectorAll('.ardbnPeopleTable')[1].querySelectorAll('.TableInner')[0].querySelectorAll('.BaseTableOuter')[0].querySelectorAll('.BaseTableInner')[0].querySelectorAll('table')[0].querySelectorAll('tbody')[0].querySelectorAll('tr'))[i + 1].querySelectorAll('td')[1].querySelectorAll('nobr')[0].querySelectorAll('span')[0].outerText === "Allocated To") {
                        item_idx = i++
                    } else {
                        i += 1
                    }
                });
                if (item_idx == -1) {
                    output += "\t"
                }
                else {
                    output += "\t" + document.querySelectorAll('.ardbnPeopleTable')[1].querySelectorAll('.TableInner')[0].querySelectorAll('.BaseTableOuter')[0].querySelectorAll('.BaseTableInner')[0].querySelectorAll('table')[0].querySelectorAll('tbody')[0].querySelectorAll('tr')[item_idx + 1].querySelectorAll('td')[0].querySelectorAll('nobr')[0].querySelectorAll('span')[0].outerText    
                }
            }
            if (supported_by) {
                output += "\t";
                Array.from(Array.from(document.querySelectorAll('.ardbnPeoplePage')).filter(node => {return node.nodeName === "FIELDSET"})[0].querySelectorAll('.ardbnPeopleTable')[0].querySelectorAll('.TableInner')[0].querySelectorAll('.BaseTableOuter')[0].querySelectorAll('.BaseTableInner')[0].querySelectorAll('table')[0].querySelectorAll('tbody')[0].querySelectorAll('tr')).slice(1).forEach(child => {
                    if (child.querySelectorAll('td')[1].querySelectorAll('span')[0].outerText === "Supported by") {
                        output += child.querySelectorAll('td')[0].querySelectorAll('span')[0].outerText + ", ";
                    }})
                output = output.slice(0, output.length - 2)
            }
            if (notes) {
                document.querySelectorAll('.TabsViewPort')[1].querySelectorAll('div')[0].querySelectorAll('dl')[0].querySelectorAll('dd')[0].querySelectorAll('span')[1].querySelectorAll('a')[0].click();
                document.querySelectorAll('.ardbnNotesLog')[0].querySelectorAll('a')[0].click();
                output += "\t" + document.querySelectorAll('.Editor')[0].value.replaceAll('\n', ' ');
            }
            console.log(output);
        } else {
            console.log(device);
            if (ci_name) {
                console.log("\tCI Name: " + document.querySelectorAll('.ardbnName')[1].querySelectorAll('textarea')[0].value);
            }
            if (description) {
                console.log("\tCI Description: " + document.querySelectorAll('.ardbnShortDescription')[0].querySelectorAll('textarea')[0].value);
            }
            if (tag_number || serial_number || ci_status || status_reason) {
                console.log("\tCI Information:");
                if (ci_id) {
                    console.log("\t\tCI ID: " + document.querySelectorAll('.arfid210000000')[1].querySelectorAll('textarea')[0].value);
                }
                if (tag_number) {
                    console.log("\t\tTag Number: " + document.querySelectorAll('.ardbnTagNumber')[1].querySelectorAll('textarea')[0].value);
                }
                if (serial_number) {
                    console.log("\t\tSerial Number: " + document.querySelectorAll('.ardbnSerialNumber')[1].querySelectorAll('textarea')[0].value);
                }
                if (part_number) {
                    console.log("\t\tPart Number: " + document.querySelectorAll('.ardbnPartNumber')[0].querySelectorAll('textarea')[0].value);
                }
                if (supported) {
                    console.log("\t\tSupported: " + document.querySelectorAll('.ardbnSupported')[0].querySelectorAll('input')[0].value);
                }
                if (company) {
                    console.log("\t\tCompany: " + document.querySelectorAll('.ardbnCompany')[1].querySelectorAll('textarea')[0].value);
                }
                if (ci_status) {
                    console.log("\t\tStatus: " + document.querySelectorAll('.ardbnAssetLifecycleStatus')[0].querySelectorAll('div')[0].querySelectorAll('input')[0].value);
                }
                if (status_reason) {
                    console.log("\t\tStatus Reason: " + document.querySelectorAll('.ardbnz1DStatusReason')[0].querySelectorAll('textarea')[0].value);
                }
            }
            if (tier1 || tier2 || tier3 || product_name || model_version || manufacturer || supplier_name) {
                console.log("\tProduct Categorization");
                if (tier1) {
                    console.log("\t\tTier 1: " + document.querySelectorAll('.ardbnCategory')[0].querySelectorAll('textarea')[0].value);
                }
                if (tier2) {
                    console.log("\t\tTier 2: " + document.querySelectorAll('.ardbnType')[0].querySelectorAll('textarea')[0].value);
                }
                if (tier3) {
                    console.log("\t\tTier 3: " + document.querySelectorAll('.ardbnItem')[0].querySelectorAll('textarea')[0].value);
                }
                if (product_name) {
                    console.log("\t\tProduct Name: " + document.querySelectorAll('.ardbnModelNumber')[0].querySelectorAll('textarea')[0].value);
                }
                if (model_version) {
                    console.log("\t\tModel/Version: " + document.querySelectorAll('.ardbnVersionNumber')[0].querySelectorAll('textarea')[0].value);
                }
                if (manufacturer) {
                    console.log("\t\tManufacturer: " + document.querySelectorAll('.arfid240001003')[1].querySelectorAll('textarea')[0].value);
                }
                if (supplier_name) {
                    console.log("\t\tSupplier Name: " + document.querySelectorAll('.arfid240001008')[1].querySelectorAll('textarea')[0].value);
                }
            }
            if (region || site_group || site || floor || room) {
                console.log("\tLocation:");
                if (region) {
                    console.log("\t\tRegion: " + document.querySelectorAll('.ardbnRegion')[2].querySelectorAll('textarea')[0].value);
                }
                if (site_group) {
                    console.log("\t\tSite Group: " + document.querySelectorAll('.ardbnSite')[1].querySelectorAll('textarea')[0].value);
                }
                if (site) {
                    console.log("\t\tSite+: " + document.querySelectorAll('.ardbnBuilding')[0].querySelectorAll('textarea')[0].value);
                }
                if (floor) {
                    console.log("\t\tFloor: " + document.querySelectorAll('.ardbnFloor')[2].querySelectorAll('textarea')[0].value);
                }
                if (room) {
                    console.log("\t\tRoom: " + document.querySelectorAll('.ardbnRoom')[2].querySelectorAll('textarea')[0].value);
                }
            }
            if (received_date || installation_date || available_date || return_date || disposal_date || last_scan_date || warranty_expiry_date || RO_end_date) {
                console.log("\tLifecycle:");
                if (received_date) {
                    console.log("\t\tReceived Date+: " + document.querySelectorAll('.ardbnReceivedDate')[0].querySelectorAll('input')[0].value);
                }
                if (installation_date) {
                    console.log("\t\tInstallation Date+: " + document.querySelectorAll('.ardbnInstallationDate')[0].querySelectorAll('input')[0].value);
                }
                if (available_date) {
                    console.log("\t\tAvailable Date+: " + document.querySelectorAll('.ardbnAvailableDate')[0].querySelectorAll('input')[0].value);
                }
                if (return_date) {
                    console.log("\t\tReturn Date+: " + document.querySelectorAll('.ardbnReturnDate')[0].querySelectorAll('input')[0].value);
                }
                if (disposal_date) {
                    console.log("\t\tDisposal Date+: " + document.querySelectorAll('.ardbnDisposalDate')[0].querySelectorAll('input')[0].value);
                }
                if (last_scan_date) {
                    console.log("\t\tLast Scan Date: " + document.querySelectorAll('.ardbnLastScanDate')[0].querySelectorAll('input')[0].value);
                }
                if (warranty_expiry_date) {
                    console.log("\t\tWarranty Expiry Date: " + document.querySelectorAll('.ardbnMGS_WarrantyExpiryDate')[0].querySelectorAll('input')[0].value);
                }
                if (RO_end_date) {
                    console.log("\t\tRO End Date: " + document.querySelectorAll('.ardbnMGS_ROEndDate')[0].querySelectorAll('input')[0].value);
                }
            }
            if (owner_name || owner_contact) {
                console.log("\tOwner Information:");
                if (owner_name) {
                    console.log("\t\tOwner Name: " + document.querySelectorAll('.ardbnOwner_name')[0].querySelectorAll('textarea')[0].value);
                }
                if (owner_contact) {
                    console.log("\t\tOwner Contact: " + document.querySelectorAll('.ardbnOwner_contact')[0].querySelectorAll('textarea')[0].value);
                }
            }
            if (used_by || allocated_to || supported_by) {
                document.querySelectorAll('.ardbnPageHolder')[0].querySelectorAll('.TabsViewPort')[0].querySelectorAll('dd')[4].querySelectorAll('a')[0].click(); // Navigate to People Tab
                console.log("\tPeople:");
                if (used_by) {
                    var i = 0;
                    var item_idx = -1;
                    Array.from(document.querySelectorAll('.ardbnPeopleTable')[1].querySelectorAll('.TableInner')[0].querySelectorAll('.BaseTableOuter')[0].querySelectorAll('.BaseTableInner')[0].querySelectorAll('table')[0].querySelectorAll('tbody')[0].querySelectorAll('tr')).slice(1).forEach(child => {
                        if (Array.from(document.querySelectorAll('.ardbnPeopleTable')[1].querySelectorAll('.TableInner')[0].querySelectorAll('.BaseTableOuter')[0].querySelectorAll('.BaseTableInner')[0].querySelectorAll('table')[0].querySelectorAll('tbody')[0].querySelectorAll('tr'))[i + 1].querySelectorAll('td')[1].querySelectorAll('nobr')[0].querySelectorAll('span')[0].outerText === "Used by") {
                            item_idx = i++
                        } else {
                            i += 1
                        }
                    });
                    if (item_idx == -1) {
                        console.log("\t\tUsed By: ");
                    } else {
                        console.log("\t\tUsed By: " + document.querySelectorAll('.ardbnPeopleTable')[1].querySelectorAll('.TableInner')[0].querySelectorAll('.BaseTableOuter')[0].querySelectorAll('.BaseTableInner')[0].querySelectorAll('table')[0].querySelectorAll('tbody')[0].querySelectorAll('tr')[item_idx + 1].querySelectorAll('td')[0].querySelectorAll('nobr')[0].querySelectorAll('span')[0].outerText);   
                    }
                }
                if (allocated_to) {
                    var i = 0;
                    var item_idx = -1;
                    Array.from(document.querySelectorAll('.ardbnPeopleTable')[1].querySelectorAll('.TableInner')[0].querySelectorAll('.BaseTableOuter')[0].querySelectorAll('.BaseTableInner')[0].querySelectorAll('table')[0].querySelectorAll('tbody')[0].querySelectorAll('tr')).slice(1).forEach(child => {
                        if (Array.from(document.querySelectorAll('.ardbnPeopleTable')[1].querySelectorAll('.TableInner')[0].querySelectorAll('.BaseTableOuter')[0].querySelectorAll('.BaseTableInner')[0].querySelectorAll('table')[0].querySelectorAll('tbody')[0].querySelectorAll('tr'))[i + 1].querySelectorAll('td')[1].querySelectorAll('nobr')[0].querySelectorAll('span')[0].outerText === "Allocated To") {
                            item_idx = i++
                        } else {
                            i += 1
                        }
                    });
                    if (item_idx == -1) {
                        console.log("\t\tAllocated To: ");
                    } else {
                        console.log("\t\tAllocated To: " + document.querySelectorAll('.ardbnPeopleTable')[1].querySelectorAll('.TableInner')[0].querySelectorAll('.BaseTableOuter')[0].querySelectorAll('.BaseTableInner')[0].querySelectorAll('table')[0].querySelectorAll('tbody')[0].querySelectorAll('tr')[item_idx + 1].querySelectorAll('td')[0].querySelectorAll('nobr')[0].querySelectorAll('span')[0].outerText);   
                    }
                }
                if (supported_by) {
                    var tempOutput = "";
                    Array.from(Array.from(document.querySelectorAll('.ardbnPeoplePage')).filter(node => {return node.nodeName === "FIELDSET"})[0].querySelectorAll('.ardbnPeopleTable')[0].querySelectorAll('.TableInner')[0].querySelectorAll('.BaseTableOuter')[0].querySelectorAll('.BaseTableInner')[0].querySelectorAll('table')[0].querySelectorAll('tbody')[0].querySelectorAll('tr')).slice(1).forEach(child => {
                        if (child.querySelectorAll('td')[1].querySelectorAll('span')[0].outerText === "Supported by") {
                            tempOutput += child.querySelectorAll('td')[0].querySelectorAll('span')[0].outerText + ", ";
                        }})
                    console.log("\t\tSupported By: " + tempOutput.slice(0, tempOutput.length - 2));
                }
            }
            if (notes) {
                document.querySelectorAll('.TabsViewPort')[1].querySelectorAll('div')[0].querySelectorAll('dl')[0].querySelectorAll('dd')[0].querySelectorAll('span')[1].querySelectorAll('a')[0].click();
                document.querySelectorAll('.ardbnNotesLog')[0].querySelectorAll('a')[0].click();
                console.log("\tNotes: " + document.querySelectorAll('.Editor')[0].value.replaceAll('\n', ' '));
            }
        }
    }

    // Go back to CI Advanced Search
    document.querySelectorAll('.ardbnz3Btn_BCItem3')[0].querySelectorAll('span')[1].querySelectorAll('a')[0].click();
    document.querySelectorAll('.ardbnbtn_ClearFields')[0].click();

    // Wait for entry to unload
    var i = 0;
    do {
        if (i % 15 == 0) { // Every 1.5 sec
            // Unsellect "CI Advanced Search" (Sometimes "CI Advanced Search" gets stuck)
            document.querySelectorAll('.ardbnz3Btn_BCItem5')[0].querySelectorAll('span')[1].querySelectorAll('a')[0].click();
        } else if (i % 5 == 0) { // Every 0.5 sec
            // Try "Go back to CI Advanced Search" again (Sometimes initial attempt fails)
            document.querySelectorAll('.ardbnz3Btn_BCItem3')[0].querySelectorAll('span')[1].querySelectorAll('a')[0].click();
        }
        await delay(100);
        item_found = document.querySelectorAll('.ardbnz3Btn_BCItem4')[0].checkVisibility();
        i += 1;
    } while (item_found)
}
if (document.querySelectorAll('.DIVPopupTitleBar').length != 0) {
    document.querySelectorAll('.DIVPopupTitleBar')[0].querySelectorAll('button')[0].click();
}
console.log("\nScript Completed");