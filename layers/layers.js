var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_CitraSatelit_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Citra Satelit<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/CitraSatelit_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [12821600.000000, -982725.361436, 12832010.000000, -972850.446785]
        })
    });
var lyr_KelasKedalamanmeter_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Kelas Kedalaman (meter)<br />\
    <img src="styles/legend/KelasKedalamanmeter_2_0.png" /> -50 s.d. -30<br />\
    <img src="styles/legend/KelasKedalamanmeter_2_1.png" /> -30 s.d. -20<br />\
    <img src="styles/legend/KelasKedalamanmeter_2_2.png" /> -20 s.d. -10<br />\
    <img src="styles/legend/KelasKedalamanmeter_2_3.png" /> -10 s.d. -5<br />\
    <img src="styles/legend/KelasKedalamanmeter_2_4.png" /> -5 s.d. -2<br />\
    <img src="styles/legend/KelasKedalamanmeter_2_5.png" /> -2 s.d. 0<br />\
    <img src="styles/legend/KelasKedalamanmeter_2_6.png" /> > 0<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/KelasKedalamanmeter_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [12821600.000000, -982725.361436, 12832010.000000, -972850.446785]
        })
    });
var format_KelasKedalamanmeter_3 = new ol.format.GeoJSON();
var features_KelasKedalamanmeter_3 = format_KelasKedalamanmeter_3.readFeatures(json_KelasKedalamanmeter_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KelasKedalamanmeter_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KelasKedalamanmeter_3.addFeatures(features_KelasKedalamanmeter_3);
var lyr_KelasKedalamanmeter_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KelasKedalamanmeter_3,
maxResolution:0.28004466152261964,
 
                style: style_KelasKedalamanmeter_3,
                popuplayertitle: 'Kelas Kedalaman (meter)',
                interactive: true,
    title: 'Kelas Kedalaman (meter)<br />\
    <img src="styles/legend/KelasKedalamanmeter_3_0.png" /> -50 s.d. -30<br />\
    <img src="styles/legend/KelasKedalamanmeter_3_1.png" /> -30 s.d. -20<br />\
    <img src="styles/legend/KelasKedalamanmeter_3_2.png" /> -20 s.d. -10<br />\
    <img src="styles/legend/KelasKedalamanmeter_3_3.png" /> -10 s.d. -5<br />\
    <img src="styles/legend/KelasKedalamanmeter_3_4.png" /> -5 s.d. -2<br />\
    <img src="styles/legend/KelasKedalamanmeter_3_5.png" /> -2 s.d. 0<br />\
    <img src="styles/legend/KelasKedalamanmeter_3_6.png" /> > 0<br />' });
var format_Daratan_4 = new ol.format.GeoJSON();
var features_Daratan_4 = format_Daratan_4.readFeatures(json_Daratan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Daratan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Daratan_4.addFeatures(features_Daratan_4);
var lyr_Daratan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Daratan_4, 
                style: style_Daratan_4,
                popuplayertitle: 'Daratan',
                interactive: false,
                title: '<img src="styles/legend/Daratan_4.png" /> Daratan'
            });

lyr_OSMStandard_0.setVisible(true);lyr_CitraSatelit_1.setVisible(true);lyr_KelasKedalamanmeter_2.setVisible(true);lyr_KelasKedalamanmeter_3.setVisible(true);lyr_Daratan_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_CitraSatelit_1,lyr_KelasKedalamanmeter_2,lyr_KelasKedalamanmeter_3,lyr_Daratan_4];
lyr_KelasKedalamanmeter_3.set('fieldAliases', {'Kelas': 'Kelas', });
lyr_Daratan_4.set('fieldAliases', {'FID': 'FID', });
lyr_KelasKedalamanmeter_3.set('fieldImages', {'Kelas': 'TextEdit', });
lyr_Daratan_4.set('fieldImages', {'FID': 'TextEdit', });
lyr_KelasKedalamanmeter_3.set('fieldLabels', {'Kelas': 'inline label - always visible', });
lyr_Daratan_4.set('fieldLabels', {'FID': 'no label', });
lyr_Daratan_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});