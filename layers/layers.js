ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([108.992111, -7.447273, 109.106388, -7.390349]);
var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_Darmakradenan_1 = new ol.format.GeoJSON();
var features_Darmakradenan_1 = format_Darmakradenan_1.readFeatures(json_Darmakradenan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Darmakradenan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Darmakradenan_1.addFeatures(features_Darmakradenan_1);
var lyr_Darmakradenan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Darmakradenan_1, 
                style: style_Darmakradenan_1,
                popuplayertitle: 'Darmakradenan',
                interactive: true,
                title: '<img src="styles/legend/Darmakradenan_1.png" /> Darmakradenan'
            });
var format_Karangbawang_2 = new ol.format.GeoJSON();
var features_Karangbawang_2 = format_Karangbawang_2.readFeatures(json_Karangbawang_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Karangbawang_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Karangbawang_2.addFeatures(features_Karangbawang_2);
var lyr_Karangbawang_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Karangbawang_2, 
                style: style_Karangbawang_2,
                popuplayertitle: 'Karangbawang',
                interactive: true,
                title: '<img src="styles/legend/Karangbawang_2.png" /> Karangbawang'
            });
var format_Kracak_3 = new ol.format.GeoJSON();
var features_Kracak_3 = format_Kracak_3.readFeatures(json_Kracak_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Kracak_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kracak_3.addFeatures(features_Kracak_3);
var lyr_Kracak_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kracak_3, 
                style: style_Kracak_3,
                popuplayertitle: 'Kracak',
                interactive: true,
                title: '<img src="styles/legend/Kracak_3.png" /> Kracak'
            });
var format_RWDARMAKRADENAN_4 = new ol.format.GeoJSON();
var features_RWDARMAKRADENAN_4 = format_RWDARMAKRADENAN_4.readFeatures(json_RWDARMAKRADENAN_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_RWDARMAKRADENAN_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RWDARMAKRADENAN_4.addFeatures(features_RWDARMAKRADENAN_4);
var lyr_RWDARMAKRADENAN_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RWDARMAKRADENAN_4, 
                style: style_RWDARMAKRADENAN_4,
                popuplayertitle: 'RW DARMAKRADENAN',
                interactive: true,
    title: 'RW DARMAKRADENAN<br />\
    <img src="styles/legend/RWDARMAKRADENAN_4_0.png" /> 1<br />\
    <img src="styles/legend/RWDARMAKRADENAN_4_1.png" /> 10<br />\
    <img src="styles/legend/RWDARMAKRADENAN_4_2.png" /> 2<br />\
    <img src="styles/legend/RWDARMAKRADENAN_4_3.png" /> 3<br />\
    <img src="styles/legend/RWDARMAKRADENAN_4_4.png" /> 4<br />\
    <img src="styles/legend/RWDARMAKRADENAN_4_5.png" /> 5<br />\
    <img src="styles/legend/RWDARMAKRADENAN_4_6.png" /> 6<br />\
    <img src="styles/legend/RWDARMAKRADENAN_4_7.png" /> 7<br />\
    <img src="styles/legend/RWDARMAKRADENAN_4_8.png" /> 8<br />\
    <img src="styles/legend/RWDARMAKRADENAN_4_9.png" /> 9<br />' });
var format_RTDARMARDENAN_5 = new ol.format.GeoJSON();
var features_RTDARMARDENAN_5 = format_RTDARMARDENAN_5.readFeatures(json_RTDARMARDENAN_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_RTDARMARDENAN_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RTDARMARDENAN_5.addFeatures(features_RTDARMARDENAN_5);
var lyr_RTDARMARDENAN_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RTDARMARDENAN_5, 
                style: style_RTDARMARDENAN_5,
                popuplayertitle: 'RT DARMARDENAN',
                interactive: true,
    title: 'RT DARMARDENAN<br />\
    <img src="styles/legend/RTDARMARDENAN_5_0.png" /> RT 001<br />\
    <img src="styles/legend/RTDARMARDENAN_5_1.png" /> RT 002<br />\
    <img src="styles/legend/RTDARMARDENAN_5_2.png" /> RT 003<br />\
    <img src="styles/legend/RTDARMARDENAN_5_3.png" /> RT 004<br />\
    <img src="styles/legend/RTDARMARDENAN_5_4.png" /> RT 005<br />\
    <img src="styles/legend/RTDARMARDENAN_5_5.png" /> RT 006<br />\
    <img src="styles/legend/RTDARMARDENAN_5_6.png" /> RT 007<br />\
    <img src="styles/legend/RTDARMARDENAN_5_7.png" /> RT 008<br />\
    <img src="styles/legend/RTDARMARDENAN_5_8.png" /> RT 009<br />' });
var format_RWKracak_6 = new ol.format.GeoJSON();
var features_RWKracak_6 = format_RWKracak_6.readFeatures(json_RWKracak_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_RWKracak_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RWKracak_6.addFeatures(features_RWKracak_6);
var lyr_RWKracak_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RWKracak_6, 
                style: style_RWKracak_6,
                popuplayertitle: 'RW Kracak',
                interactive: true,
    title: 'RW Kracak<br />\
    <img src="styles/legend/RWKracak_6_0.png" /> RW 001<br />\
    <img src="styles/legend/RWKracak_6_1.png" /> RW 002<br />\
    <img src="styles/legend/RWKracak_6_2.png" /> RW 003<br />\
    <img src="styles/legend/RWKracak_6_3.png" /> RW 004<br />\
    <img src="styles/legend/RWKracak_6_4.png" /> RW 005<br />\
    <img src="styles/legend/RWKracak_6_5.png" /> RW 006<br />' });
var format_RWKarangbawang_7 = new ol.format.GeoJSON();
var features_RWKarangbawang_7 = format_RWKarangbawang_7.readFeatures(json_RWKarangbawang_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_RWKarangbawang_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RWKarangbawang_7.addFeatures(features_RWKarangbawang_7);
var lyr_RWKarangbawang_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RWKarangbawang_7, 
                style: style_RWKarangbawang_7,
                popuplayertitle: 'RW Karangbawang',
                interactive: true,
    title: 'RW Karangbawang<br />\
    <img src="styles/legend/RWKarangbawang_7_0.png" /> RW 001<br />\
    <img src="styles/legend/RWKarangbawang_7_1.png" /> RW 002<br />\
    <img src="styles/legend/RWKarangbawang_7_2.png" /> RW 003<br />\
    <img src="styles/legend/RWKarangbawang_7_3.png" /> RW 004<br />\
    <img src="styles/legend/RWKarangbawang_7_4.png" /> RW 005<br />\
    <img src="styles/legend/RWKarangbawang_7_5.png" /> RW 006<br />\
    <img src="styles/legend/RWKarangbawang_7_6.png" /> RW 007<br />' });
var format_Sungai_8 = new ol.format.GeoJSON();
var features_Sungai_8 = format_Sungai_8.readFeatures(json_Sungai_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Sungai_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sungai_8.addFeatures(features_Sungai_8);
var lyr_Sungai_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sungai_8, 
                style: style_Sungai_8,
                popuplayertitle: 'Sungai',
                interactive: true,
                title: '<img src="styles/legend/Sungai_8.png" /> Sungai'
            });
var format_Jalan_9 = new ol.format.GeoJSON();
var features_Jalan_9 = format_Jalan_9.readFeatures(json_Jalan_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Jalan_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_9.addFeatures(features_Jalan_9);
var lyr_Jalan_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_9, 
                style: style_Jalan_9,
                popuplayertitle: 'Jalan',
                interactive: true,
                title: '<img src="styles/legend/Jalan_9.png" /> Jalan'
            });

lyr_GoogleMaps_0.setVisible(true);lyr_Darmakradenan_1.setVisible(true);lyr_Karangbawang_2.setVisible(true);lyr_Kracak_3.setVisible(true);lyr_RWDARMAKRADENAN_4.setVisible(true);lyr_RTDARMARDENAN_5.setVisible(true);lyr_RWKracak_6.setVisible(true);lyr_RWKarangbawang_7.setVisible(true);lyr_Sungai_8.setVisible(true);lyr_Jalan_9.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_Darmakradenan_1,lyr_Karangbawang_2,lyr_Kracak_3,lyr_RWDARMAKRADENAN_4,lyr_RTDARMARDENAN_5,lyr_RWKracak_6,lyr_RWKarangbawang_7,lyr_Sungai_8,lyr_Jalan_9];
lyr_Darmakradenan_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', });
lyr_Karangbawang_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', });
lyr_Kracak_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', });
lyr_RWDARMAKRADENAN_4.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'Ket': 'Ket', });
lyr_RTDARMARDENAN_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'RT': 'RT', 'RW': 'RW', });
lyr_RWKracak_6.set('fieldAliases', {'Id': 'Id', 'RW': 'RW', });
lyr_RWKarangbawang_7.set('fieldAliases', {'Id': 'Id', 'RW': 'RW', });
lyr_Sungai_8.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'blockage': 'blockage', 'covered': 'covered', 'layer': 'layer', 'natural': 'natural', 'landuse': 'landuse', 'smoothness': 'smoothness', 'name': 'name', 'diameter': 'diameter', 'tunnel': 'tunnel', 'name_sw': 'name_sw', 'barrier': 'barrier', 'oneway': 'oneway', 'operator': 'operator', 'parking': 'parking', 'man_made': 'man_made', 'amenity': 'amenity', 'name_en': 'name_en', 'depth': 'depth', 'capacity': 'capacity', 'waterway': 'waterway', 'name_fr': 'name_fr', 'water': 'water', 'public_tra': 'public_tra', 'width': 'width', 'surface': 'surface', 'bridge': 'bridge', 'aeroway': 'aeroway', 'building': 'building', 'railway': 'railway', 'highway': 'highway', 'pump': 'pump', 'Shape_Leng': 'Shape_Leng', });
lyr_Jalan_9.set('fieldAliases', {'Ket': 'Ket', });
lyr_Darmakradenan_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', });
lyr_Karangbawang_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', });
lyr_Kracak_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', });
lyr_RWDARMAKRADENAN_4.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'Ket': 'TextEdit', });
lyr_RTDARMARDENAN_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'RT': 'TextEdit', 'RW': 'TextEdit', });
lyr_RWKracak_6.set('fieldImages', {'Id': 'Range', 'RW': 'TextEdit', });
lyr_RWKarangbawang_7.set('fieldImages', {'Id': 'Range', 'RW': 'TextEdit', });
lyr_Sungai_8.set('fieldImages', {'OBJECTID': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'blockage': 'TextEdit', 'covered': 'TextEdit', 'layer': 'TextEdit', 'natural': 'TextEdit', 'landuse': 'TextEdit', 'smoothness': 'TextEdit', 'name': 'TextEdit', 'diameter': 'TextEdit', 'tunnel': 'TextEdit', 'name_sw': 'TextEdit', 'barrier': 'TextEdit', 'oneway': 'TextEdit', 'operator': 'TextEdit', 'parking': 'TextEdit', 'man_made': 'TextEdit', 'amenity': 'TextEdit', 'name_en': 'TextEdit', 'depth': 'TextEdit', 'capacity': 'TextEdit', 'waterway': 'TextEdit', 'name_fr': 'TextEdit', 'water': 'TextEdit', 'public_tra': 'TextEdit', 'width': 'TextEdit', 'surface': 'TextEdit', 'bridge': 'TextEdit', 'aeroway': 'TextEdit', 'building': 'TextEdit', 'railway': 'TextEdit', 'highway': 'TextEdit', 'pump': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_Jalan_9.set('fieldImages', {'Ket': 'TextEdit', });
lyr_Darmakradenan_1.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', });
lyr_Karangbawang_2.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', });
lyr_Kracak_3.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', });
lyr_RWDARMAKRADENAN_4.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'Ket': 'no label', });
lyr_RTDARMARDENAN_5.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'RT': 'no label', 'RW': 'no label', });
lyr_RWKracak_6.set('fieldLabels', {'Id': 'no label', 'RW': 'no label', });
lyr_RWKarangbawang_7.set('fieldLabels', {'Id': 'no label', 'RW': 'no label', });
lyr_Sungai_8.set('fieldLabels', {'OBJECTID': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'blockage': 'no label', 'covered': 'no label', 'layer': 'no label', 'natural': 'no label', 'landuse': 'no label', 'smoothness': 'no label', 'name': 'no label', 'diameter': 'no label', 'tunnel': 'no label', 'name_sw': 'no label', 'barrier': 'no label', 'oneway': 'no label', 'operator': 'no label', 'parking': 'no label', 'man_made': 'no label', 'amenity': 'no label', 'name_en': 'no label', 'depth': 'no label', 'capacity': 'no label', 'waterway': 'no label', 'name_fr': 'no label', 'water': 'no label', 'public_tra': 'no label', 'width': 'no label', 'surface': 'no label', 'bridge': 'no label', 'aeroway': 'no label', 'building': 'no label', 'railway': 'no label', 'highway': 'no label', 'pump': 'no label', 'Shape_Leng': 'no label', });
lyr_Jalan_9.set('fieldLabels', {'Ket': 'no label', });
lyr_Jalan_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});