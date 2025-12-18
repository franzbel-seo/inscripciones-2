/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 79.75378578097062, "KoPercent": 20.246214219029383};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.3842086385957139, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.23344927536231885, 500, 1500, "Obtener periodo academico [SELECT 1]"], "isController": false}, {"data": [0.39753309616842597, 500, 1500, "Obtener departamento/programa  [SELECT 2]"], "isController": false}, {"data": [0.486997226074896, 500, 1500, "Validar formacion integral"], "isController": false}, {"data": [0.47833499911811395, 500, 1500, "Obtener programa de profesionalizacion [SELECT 3]"], "isController": false}, {"data": [0.1351937708036139, 500, 1500, "Obtener malla [MALLA]"], "isController": false}, {"data": [0.0, 500, 1500, "Obtener perfil"], "isController": false}, {"data": [0.33213081790762317, 500, 1500, "Obtner materias aprobadas "], "isController": false}, {"data": [0.4999423099111573, 500, 1500, "Obtener última carrera"], "isController": false}, {"data": [0.5275478161575792, 500, 1500, "Obtener encabezado inscripciones"], "isController": false}, {"data": [0.6130660350758473, 500, 1500, "Obtener parametros desde token"], "isController": false}, {"data": [0.4930828928129569, 500, 1500, "Iniciar sesión [POST]"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 189591, 38385, 20.246214219029383, 1149.470444272123, 1, 94444, 1076.0, 2930.9000000000015, 3869.9500000000007, 4560.990000000002, 644.0414842192155, 3221.523617700474, 278.53118221914417], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Obtener periodo academico [SELECT 1]", 17250, 8257, 47.86666666666667, 1137.789739130435, 3, 3176, 1218.0, 1827.0, 2007.4500000000007, 2340.470000000005, 58.98020658458446, 57.53621659818409, 27.906953541975103], "isController": false}, {"data": ["Obtener departamento/programa  [SELECT 2]", 17147, 686, 4.000699830874205, 1213.218172275028, 3, 3358, 1292.0, 1990.2000000000007, 2225.0, 2530.0, 58.643273653790246, 45.170121165290105, 29.04507186874776], "isController": false}, {"data": ["Validar formacion integral", 17304, 581, 3.3576051779935274, 1044.367718446599, 3, 2988, 1110.0, 1736.0, 1929.0, 2285.9500000000007, 59.14967218830543, 38.2978933494647, 27.228480334075666], "isController": false}, {"data": ["Obtener programa de profesionalizacion [SELECT 3]", 17009, 604, 3.551061202892586, 1048.4364748074508, 4, 3218, 1077.0, 1792.0, 2016.0, 2299.0, 58.20813798295747, 46.898861798877526, 25.81072968177852], "isController": false}, {"data": ["Obtener malla [MALLA]", 16824, 10311, 61.287446504992865, 1271.9274251069892, 5, 7050, 1304.0, 2176.0, 2420.75, 3055.0, 57.649013997635656, 354.2276939452088, 31.470694056573066], "isController": false}, {"data": ["Obtener perfil", 16784, 16784, 100.0, 11.950190657769333, 1, 3045, 5.0, 14.0, 34.0, 85.0, 57.86428921112329, 94.87709139206642, 23.453121875624877], "isController": false}, {"data": ["Obtner materias aprobadas ", 16909, 277, 1.6381808504346798, 2308.1741084629416, 2, 94444, 1450.0, 2626.0, 8387.0, 20419.60000000002, 57.814872054378604, 1012.7725678802894, 23.998028069523844], "isController": false}, {"data": ["Obtener última carrera", 17334, 560, 3.230644975193262, 1019.9334833275657, 5, 3100, 1074.0, 1678.0, 1883.0, 2334.300000000003, 59.312638580931264, 58.159077302282654, 24.56112095399284], "isController": false}, {"data": ["Obtener encabezado inscripciones", 17515, 177, 1.0105623751070512, 990.4280331144734, 4, 28456, 1033.0, 1718.0, 1958.0, 2342.0, 59.76469464216252, 730.5270239894768, 24.515458841822323], "isController": false}, {"data": ["Obtener parametros desde token", 17733, 127, 0.7161788755427734, 1097.7755596909658, 3, 8585, 557.0, 2991.6000000000004, 4267.5999999999985, 6048.299999999999, 60.5135100088042, 756.9253351482041, 21.55308115496243], "isController": false}, {"data": ["Iniciar sesión [POST]", 17782, 21, 0.1180969519739062, 1488.7306264762203, 15, 7539, 957.0, 3744.0, 4810.249999999993, 6623.0, 60.58871432124762, 45.65506135599703, 20.943395304774995], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["401/NotAuthorized", 3079, 8.021362511397681, 1.62402223734249], "isController": false}, {"data": ["500/Internal Server Error", 10058, 26.202943858277973, 5.305104145238961], "isController": false}, {"data": ["401/Unauthorized", 20, 0.05210368633580826, 0.010549023951558881], "isController": false}, {"data": ["404/Not Found", 25228, 65.72358994398854, 13.306538812496374], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 189591, 38385, "404/Not Found", 25228, "500/Internal Server Error", 10058, "401/NotAuthorized", 3079, "401/Unauthorized", 20, "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": ["Obtener periodo academico [SELECT 1]", 17250, 8257, "404/Not Found", 8003, "401/NotAuthorized", 233, "500/Internal Server Error", 21, "", "", "", ""], "isController": false}, {"data": ["Obtener departamento/programa  [SELECT 2]", 17147, 686, "404/Not Found", 425, "401/NotAuthorized", 240, "500/Internal Server Error", 21, "", "", "", ""], "isController": false}, {"data": ["Validar formacion integral", 17304, 581, "500/Internal Server Error", 361, "401/NotAuthorized", 220, "", "", "", "", "", ""], "isController": false}, {"data": ["Obtener programa de profesionalizacion [SELECT 3]", 17009, 604, "500/Internal Server Error", 360, "401/NotAuthorized", 244, "", "", "", "", "", ""], "isController": false}, {"data": ["Obtener malla [MALLA]", 16824, 10311, "500/Internal Server Error", 8887, "401/NotAuthorized", 1408, "404/Not Found", 16, "", "", "", ""], "isController": false}, {"data": ["Obtener perfil", 16784, 16784, "404/Not Found", 16784, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Obtner materias aprobadas ", 16909, 277, "401/NotAuthorized", 257, "500/Internal Server Error", 20, "", "", "", "", "", ""], "isController": false}, {"data": ["Obtener última carrera", 17334, 560, "500/Internal Server Error", 361, "401/NotAuthorized", 199, "", "", "", "", "", ""], "isController": false}, {"data": ["Obtener encabezado inscripciones", 17515, 177, "401/NotAuthorized", 156, "500/Internal Server Error", 21, "", "", "", "", "", ""], "isController": false}, {"data": ["Obtener parametros desde token", 17733, 127, "401/NotAuthorized", 122, "500/Internal Server Error", 5, "", "", "", "", "", ""], "isController": false}, {"data": ["Iniciar sesión [POST]", 17782, 21, "401/Unauthorized", 20, "500/Internal Server Error", 1, "", "", "", "", "", ""], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
